#!/usr/bin/env python3
"""Replace the bundled web layer and Android version metadata in the base APK."""
import argparse
import json
import struct
import sys
import zipfile

RES_VERSION_CODE = 0x0101021B
RES_VERSION_NAME = 0x0101021C


def patch_manifest(data, name, code):
    b = bytearray(data)
    if struct.unpack_from("<H", b, 0)[0] != 0x0003:
        raise SystemExit("AndroidManifest.xml is not in expected binary format")
    pos = 8
    t, hs, sz = struct.unpack_from("<HHI", b, pos)
    assert t == 0x0001, "string pool not found"
    scount, _stl, flags, sstart, _ystart = struct.unpack_from("<IIIII", b, pos + 8)
    utf8 = bool(flags & 0x100)
    offs = struct.unpack_from("<%dI" % scount, b, pos + hs)
    base = pos + sstart

    def read_str(i):
        o = base + offs[i]
        if utf8:
            l = b[o]
            o += 1 if not (l & 0x80) else 2
            bl = b[o]
            o += 1 if not (bl & 0x80) else 2
            return o, bl, b[o:o + bl].decode("utf-8")
        l = struct.unpack_from("<H", b, o)[0]
        o += 2
        return o, l, b[o:o + l * 2].decode("utf-16le")

    pos += sz
    t, hs, sz = struct.unpack_from("<HHI", b, pos)
    resmap = []
    if t == 0x0180:
        resmap = list(struct.unpack_from("<%dI" % ((sz - hs) // 4), b, pos + hs))
        pos += sz
    old_name = old_code = None
    while pos < len(b):
        t, hs, sz = struct.unpack_from("<HHI", b, pos)
        if t == 0x0102:
            _ns, nm, a_start, a_size, a_count = struct.unpack_from("<IIHHH", b, pos + 16)
            if read_str(nm)[2] == "manifest":
                ap = pos + 16 + a_start
                for k in range(a_count):
                    o = ap + k * a_size
                    _ans, anm, raw, _vsz, _r0, _vtype, vdata = struct.unpack_from("<IIIHBBI", b, o)
                    rid = resmap[anm] if anm < len(resmap) else 0
                    if rid == RES_VERSION_CODE:
                        old_code = vdata
                        struct.pack_into("<I", b, o + 16, code)
                    elif rid == RES_VERSION_NAME:
                        idx = raw if raw != 0xFFFFFFFF else vdata
                        so, sl, cur = read_str(idx)
                        if len(cur) != len(name):
                            raise SystemExit("versionName length must remain the same (%r -> %r)" % (cur, name))
                        old_name = cur
                        enc = name.encode("utf-8") if utf8 else name.encode("utf-16le")
                        b[so:so + len(enc)] = enc
                break
        pos += sz
    if old_name is None or old_code is None:
        raise SystemExit("versionName/versionCode not found in manifest")
    return bytes(b), old_name, old_code


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", required=True)
    ap.add_argument("--web", required=True)
    ap.add_argument("--version", required=True)
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    ver = json.load(open(a.version, encoding="utf-8"))
    html = open(a.web, "rb").read()
    expected = ("versionName:'%s'" % ver.get("webVersion", ver["versionName"])).encode()
    if expected not in html:
        print("WARNING: web version marker does not match version.json", file=sys.stderr)
    with zipfile.ZipFile(a.base) as zin, zipfile.ZipFile(a.out, "w") as zout:
        for info in zin.infolist():
            n = info.filename
            if ((n.startswith("META-INF/") and n.rsplit(".", 1)[-1].upper() in ("SF", "RSA", "DSA", "EC"))
                    or n == "META-INF/MANIFEST.MF"):
                continue
            data = zin.read(n)
            ct = info.compress_type
            if n == "assets/public/index.html":
                data = html
                ct = zipfile.ZIP_DEFLATED
            elif n == "AndroidManifest.xml":
                data, old_name, old_code = patch_manifest(data, ver["versionName"], int(ver["versionCode"]))
                print("Manifest: %s (%s) -> %s (%s)" % (old_name, old_code, ver["versionName"], ver["versionCode"]))
            zi = zipfile.ZipInfo(n, date_time=(2026, 12, 11, 12, 0, 0))
            zi.compress_type = ct
            zi.external_attr = info.external_attr
            zout.writestr(zi, data)
    print("Wrote:", a.out)


if __name__ == "__main__":
    main()
