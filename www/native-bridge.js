import { Capacitor, registerPlugin } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

const isAndroid = Capacitor.getPlatform() === 'android';
const Native = isAndroid ? registerPlugin('AppartmanNative') : null;
if (Native) window.AppartmanNative = Native;
const ATTACHMENT_DIR = 'appartman/documents';
const safeFileName = (value) => String(value || 'belge').replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 120);
const BACKUP_FOLDER_KEY = '__appartman_backup_tree__';
const getBackupFolder = () => {
  try {
    const value = JSON.parse(localStorage.getItem(BACKUP_FOLDER_KEY) || 'null');
    if (value && typeof value === 'object') return value;
    // Earlier builds stored only the tree URI; native code can still resolve/create APPartman.
    const legacy = localStorage.getItem(BACKUP_FOLDER_KEY);
    return legacy ? { treeUri: legacy } : null;
  } catch (_) { const legacy = localStorage.getItem(BACKUP_FOLDER_KEY); return legacy ? { treeUri: legacy } : null; }
};
const receiptPathFor = (row) => `${ATTACHMENT_DIR}/${safeFileName(`${row.id || row.docNo || 'receipt'}-${row.receiptImageName || row.docNo || 'makbuz.png'}`)}`;
const documentExtension = (row) => {
  const original = String(row.originalName || row.fileName || row.name || '');
  const fromName = original.match(/\.(pdf|png|jpe?g|webp)$/i)?.[1]?.toLowerCase();
  if (fromName) return fromName === 'jpeg' ? 'jpg' : fromName;
  const mime = String(row.mime || row.docMime || '').toLowerCase();
  return mime === 'application/pdf' ? 'pdf' : ({ 'image/jpeg':'jpg', 'image/png':'png', 'image/webp':'webp', 'image/gif':'gif', 'image/bmp':'bmp', 'image/heic':'heic', 'image/heif':'heif', 'image/avif':'avif' }[mime] || 'img');
};
const attachmentFileNameFor = (row) => safeFileName(`${row.docNo || row.id || 'belge'}.${documentExtension(row)}`);
const attachmentPathFor = (row) => `${ATTACHMENT_DIR}/${attachmentFileNameFor(row)}`;
const isValidReceiptPath = (value) => typeof value === 'string' && value.startsWith(`${ATTACHMENT_DIR}/`) && /^[A-Za-z0-9._/-]+$/.test(value) && !value.split('/').some((part) => !part || part === '.' || part === '..');
const readDataUrl = async (path, mime = 'image/png') => {
  const { data } = await Filesystem.readFile({ path, directory: Directory.Data });
  return String(data).startsWith('data:') ? String(data) : `data:${mime || 'application/octet-stream'};base64,${data}`;
};

const AppartmanBackup = {
  isAndroid,
  hasBackupFolderAccess() { return !isAndroid || !!getBackupFolder()?.treeUri; },
  async ensureFolderAccess() {
    if (!isAndroid) return null;
    const existing = getBackupFolder();
    return existing?.treeUri ? existing : this.chooseBackupFolder();
  },
  async saveBackup(json, fileName) {
    if (isAndroid) { const folder = await this.ensureFolderAccess(); return Native.saveBackup({ json, fileName, ...folder }); }
    const path = `APPartman/Yedekler/${safeFileName(fileName)}`;
    await Filesystem.writeFile({ path, data: json, directory: Directory.Documents, encoding: Encoding.UTF8, recursive: true });
    return { name: fileName };
  },
  async listBackups() {
    if (isAndroid) { const folder = await this.ensureFolderAccess(); const result = await Native.listBackups(folder); return result.files || []; }
    try {
      const result = await Filesystem.readdir({ path: 'APPartman/Yedekler', directory: Directory.Documents });
      return (result.files || []).filter((f) => f.type === 'file' && f.name.endsWith('.json')).map((f) => ({ name: f.name, modified: 0 }));
    } catch (error) {
      if (/not exist|does not exist|doesn't exist/i.test(String(error?.message || error))) return [];
      throw error;
    }
  },
  async readBackup(fileName) {
    if (isAndroid) { const folder = await this.ensureFolderAccess(); const result = await Native.readBackup({ fileName, ...folder }); return result.json; }
    const result = await Filesystem.readFile({ path: `APPartman/Yedekler/${safeFileName(fileName)}`, directory: Directory.Documents, encoding: Encoding.UTF8 });
    return result.data;
  },
  async saveReceipt(dataUrl, fileName) {
    const path = `${ATTACHMENT_DIR}/${safeFileName(fileName)}`;
    await Filesystem.writeFile({ path, data: String(dataUrl).split(',').pop(), directory: Directory.Data, recursive: true });
    if (isAndroid) {
      const mimeType = String(dataUrl).match(/^data:([^;,]+)/)?.[1] || 'application/octet-stream';
      const folder = await this.ensureFolderAccess();
      await Native.publishFileToChosenFolder({ ...folder, data: dataUrl, fileName, mimeType, folderName: 'Makbuzlar' });
      return 'OK';
    }
    return 'OK';
  },
  async savePdfAndOpen(dataUrl, fileName, title = fileName) {
    if (!isAndroid || !Native?.savePdfAndOpen) throw new Error('Android PDF dışa aktarma özelliği kullanılamıyor.');
    const folder = await this.ensureFolderAccess();
    return Native.savePdfAndOpen({ data: String(dataUrl), fileName: safeFileName(fileName), title: String(title || fileName), ...folder });
  },
  async saveSvgPdfAndOpen(svg, fileName, title = fileName) {
    if (!isAndroid || !Native?.saveSvgPdfAndOpen) throw new Error('Android doğrudan PDF üretimi kullanılamıyor.');
    const folder = await this.ensureFolderAccess();
    return Native.saveSvgPdfAndOpen({ svg: String(svg), fileName: safeFileName(fileName), title: String(title || fileName), ...folder });
  },
  async openDocumentAndView(dataUrl, fileName, title = fileName, mimeType = '') {
    if (!isAndroid || !Native?.openDocumentAndView) throw new Error('Android yerel belge görüntüleme özelliği kullanılamıyor.');
    const folder = await this.ensureFolderAccess();
    return Native.openDocumentAndView({ data: String(dataUrl), fileName: safeFileName(fileName), title: String(title || fileName), mimeType, ...folder });
  },
  async shareDataUrl(dataUrl, fileName, title = fileName) {
    const path = `${ATTACHMENT_DIR}/${safeFileName(fileName)}`;
    await Filesystem.writeFile({ path, data: String(dataUrl).split(',').pop(), directory: Directory.Cache, recursive: true });
    const { uri } = await Filesystem.getUri({ path, directory: Directory.Cache });
    // Pass the cache URI through Capacitor Share; Android FileProvider is
    // configured by prepare-native.mjs and verified after cap sync.
    await Share.share({ title, url: uri, dialogTitle: 'Paylaş' });
    return true;
  },
  async copyText(text) {
    if (isAndroid && Native?.copyText) return Native.copyText({ text: String(text ?? '') });
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(String(text ?? '')); return { copied: true }; }
    throw new Error('Bu cihazda panoya kopyalama desteklenmiyor.');
  },
  async publishBackup(json, fileName) {
    if (!isAndroid) {
      const path = `APPartman/Yedekler/${safeFileName(fileName)}`;
      await Filesystem.writeFile({ path, data: json, directory: Directory.Documents, encoding: Encoding.UTF8, recursive: true });
      const { uri } = await Filesystem.getUri({ path, directory: Directory.Documents });
      await Share.share({ title: fileName, url: uri, dialogTitle: 'Yedeği paylaş veya Dosyalar’a kaydet' });
      return { uri };
    }
    let chosen = getBackupFolder();
    if (!chosen?.treeUri) chosen = await this.chooseBackupFolder();
    return Native.exportBackupToChosenFolder({ ...chosen, json, fileName });
  },
  async chooseBackupFolder() {
    if (!isAndroid) throw new Error('iOS’ta Dosyalar uygulamasını paylaşım ekranından kullanın.');
    const result = await Native.chooseBackupFolder();
    localStorage.setItem(BACKUP_FOLDER_KEY, JSON.stringify(result));
    await this.mirrorAppBackups();
    await window.__APPartmanPublishDocuments?.(window.__APPartmanGetState?.());
    return result;
  },
  async mirrorAppBackups() {
    if (!isAndroid) return;
    const folder = getBackupFolder();
    if (!folder?.treeUri) return;
    const listed = await Native.listBackups(folder);
    for (const item of listed.files || []) {
      const read = await Native.readBackup({ ...folder, fileName: item.name });
      await Native.exportBackupToChosenFolder({ ...folder, json: read.json, fileName: item.name });
    }
  },
  async exportBackupToChosenFolder(json, fileName) {
    if (!isAndroid) throw new Error('iOS’ta yedeği Dosyalar uygulamasına kaydetmek için paylaşım ekranını kullanın.');
    const folder = getBackupFolder();
    if (!folder?.treeUri) throw new Error('Önce Telefon/APPartman hedef klasörünü seçin.');
    return Native.exportBackupToChosenFolder({ ...folder, json, fileName });
  }
};
if (Capacitor.isNativePlatform()) window.AppartmanBackup = AppartmanBackup;

function walkRecords(value, visitor) {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) { value.forEach((item) => walkRecords(item, visitor)); return; }
  visitor(value);
  Object.values(value).forEach((item) => walkRecords(item, visitor));
}

let documentQueue = Promise.resolve();
window.__APPartmanExternalizeDocuments = (state) => {
  if (!Capacitor.isNativePlatform()) return Promise.resolve();
  documentQueue = documentQueue.catch(() => {}).then(async () => {
    const rows = [];
    walkRecords(state, (row) => {
      if (!row.receiptImageRef && typeof row.receiptImageData === 'string' && row.receiptImageData.startsWith('data:')) {
        rows.push({ row, path: receiptPathFor(row), key: 'receiptImageData', refKey: 'receiptImageRef', name: row.receiptImageName || `${row.docNo || row.id || 'makbuz'}.png` });
      } else if (!row.ref && typeof row.data === 'string' && row.data.startsWith('data:') && (row.name || row.fileName)) {
        rows.push({ row, path: attachmentPathFor(row), key: 'data', refKey: 'ref', name: attachmentFileNameFor(row) });
      } else if (!row.docDataRef && typeof row.docData === 'string' && row.docData.startsWith('data:') && row.docNo) {
        rows.push({ row, path: `${ATTACHMENT_DIR}/${attachmentFileNameFor({ ...row, name: row.docName || row.docNo })}`, key: 'docData', refKey: 'docDataRef', name: attachmentFileNameFor({ ...row, name: row.docName || row.docNo }) });
      }
    });
    if (isAndroid && rows.length && !getBackupFolder()?.treeUri) await window.AppartmanBackup.ensureFolderAccess();
    for (const { row, path, key, refKey, name } of rows) {
      const dataUrl = row[key];
      const base64 = dataUrl.replace(/^data:[^,]*;base64,/, '');
      await Filesystem.writeFile({ path, data: base64, directory: Directory.Data, recursive: true });
      row[refKey] = path;
      const folder = isAndroid ? getBackupFolder() : null;
      if (folder?.treeUri) {
        const mimeType = String(dataUrl).match(/^data:([^;,]+)/)?.[1] || row.mime || 'application/octet-stream';
        await Native.publishFileToChosenFolder({ ...folder, data: dataUrl, fileName: safeFileName(name), mimeType, folderName: key === 'receiptImageData' ? 'Makbuzlar' : 'Belgeler' });
      }
    }
    if (!rows.length) return;
    const durable = JSON.parse(localStorage.getItem('apt') || 'null');
    if (!durable) throw new Error('Kayıtlar belge taşıması sırasında okunamadı.');
    walkRecords(durable, (row) => {
      if (typeof row.receiptImageData === 'string' && row.receiptImageData.startsWith('data:')) {
        row.receiptImageRef = receiptPathFor(row);
        delete row.receiptImageData;
      }
      if (typeof row.data === 'string' && row.data.startsWith('data:')) {
        row.ref = row.ref || attachmentPathFor(row);
        delete row.data;
      }
      if (typeof row.docData === 'string' && row.docData.startsWith('data:')) {
        row.docDataRef = row.docDataRef || `${ATTACHMENT_DIR}/${attachmentFileNameFor({ ...row, name: row.docName || row.docNo })}`;
        delete row.docData;
      }
    });
    localStorage.setItem('apt', JSON.stringify(durable));
  }).catch((error) => {
    window.showBackupMessage?.(`Belge uygulama dosyalarına taşınamadı; mevcut kayıt korunuyor. ${error?.message || ''}`, 'error');
    throw error;
  });
  return documentQueue;
};

window.__APPartmanSerializeState = (state) => {
  const durable = JSON.parse(JSON.stringify(state));
  walkRecords(durable, (row) => { if (isValidReceiptPath(row.receiptImageRef)) delete row.receiptImageData; });
  walkRecords(durable, (row) => { if (isValidReceiptPath(row.ref)) delete row.data; });
  walkRecords(durable, (row) => { if (isValidReceiptPath(row.docDataRef)) delete row.docData; });
  return JSON.stringify(durable);
};

async function hydrateDocuments() {
  const state = window.__APPartmanGetState?.();
  if (!state) return;
  let changed = false;
  const tasks = [];
  walkRecords(state, (row) => {
    if (!row.receiptImageData && typeof row.receiptImageRef === 'string') {
      tasks.push((async () => {
        if (!isValidReceiptPath(row.receiptImageRef)) throw new Error('Belge dosya referansı geçersiz.');
        row.receiptImageData = await readDataUrl(row.receiptImageRef);
        changed = true;
      })());
    }
    if (!row.data && typeof row.ref === 'string') {
      tasks.push((async () => {
        if (!isValidReceiptPath(row.ref)) throw new Error('Ek belge dosya referansı geçersiz.');
        row.data = await readDataUrl(row.ref);
        changed = true;
      })());
    }
    if (!row.docData && typeof row.docDataRef === 'string') {
      tasks.push((async () => {
        if (!isValidReceiptPath(row.docDataRef)) throw new Error('Gider belge dosya referansı geçersiz.');
        row.docData = await readDataUrl(row.docDataRef, row.docMime);
        changed = true;
      })());
    }
  });
  const settled = await Promise.allSettled(tasks);
  const failure = settled.find((result) => result.status === 'rejected');
  if (failure) window.showBackupMessage?.(`Bir veya daha fazla belge açılamadı: ${failure.reason?.message || 'Dosya bulunamadı.'}`, 'error');
  if (changed) window.__APPartmanRender?.();
}

if (isAndroid) {
  Native.getBuildInfo().then((info) => {
    if (window.APPartmanBuild) {
      window.APPartmanBuild.includeTests = !!window.APPartmanBuild.includeTests && info.includeTests !== false;
      if (!window.APPartmanBuild.includeTests) {
        const style = document.createElement('style');
        style.textContent = '.ap-test-entry{display:none!important}';
        document.head.appendChild(style);
      }
    }
  }).catch(() => {});
}

window.chooseAppBackupFolder = async () => {
  try {
    await window.__APPartmanReady;
    const folder = await window.AppartmanBackup.chooseBackupFolder();
    window.showBackupMessage?.(`${folder.displayPath || 'Telefon/APPartman'} hedefi seçildi. Yedekler ve oluşturulan makbuzlar burada saklanacak.`, 'success');
  } catch (error) {
    window.showBackupMessage?.(error?.message || 'Hedef klasör seçilemedi.', 'error');
  }
};

window.__APPartmanPublishDocuments = async (state) => {
  if (!isAndroid || !state) return;
  const folder = getBackupFolder();
  if (!folder?.treeUri) return;
  const tasks = [];
  walkRecords(state, (row) => {
    const data = row.receiptImageData || row.data;
    if (typeof data !== 'string' || !data.startsWith('data:')) return;
    const name = row.receiptImageName || attachmentFileNameFor(row);
    const mimeType = String(data).match(/^data:([^;,]+)/)?.[1] || row.mime || 'application/octet-stream';
    tasks.push(Native.publishFileToChosenFolder({ ...folder, data, fileName: safeFileName(name), mimeType, folderName: row.receiptImageData ? 'Makbuzlar' : 'Belgeler' }));
  });
  await Promise.all(tasks);
};

if (!isAndroid) {
  const hideFolderPicker = () => document.querySelectorAll('[data-android-folder-picker]').forEach((node) => { node.hidden = true; });
  new MutationObserver(hideFolderPicker).observe(document.documentElement, { childList: true, subtree: true });
  hideFolderPicker();
}

if (Capacitor.isNativePlatform()) {
  App.addListener('backButton', async () => {
    const handled = window.__appBack?.() === '1';
    if (!handled) {
      try { await App.exitApp(); }
      catch (_) { if (Native?.exitApp) await Native.exitApp(); }
    }
  });
  window.__APPartmanReady = window.__APPartmanExternalizeDocuments?.(window.__APPartmanGetState?.())
    .then(hydrateDocuments)
    .catch((error) => window.showBackupMessage?.(`Belgeler yüklenemedi: ${error.message}`, 'error'));
} else {
  window.__APPartmanReady = Promise.resolve();
}

window.AppartmanShare = {
  async shareDocument(path, title = 'APPartman belgesi') {
    const { uri } = await Filesystem.getUri({ path, directory: Directory.Data });
    await Share.share({ title, url: uri, dialogTitle: title });
  }
};
