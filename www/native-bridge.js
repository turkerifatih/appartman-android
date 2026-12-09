import { Capacitor, registerPlugin } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

const isAndroid = Capacitor.getPlatform() === 'android';
const Native = isAndroid ? registerPlugin('AppartmanNative') : null;
if (Native) window.AppartmanNative = Native;
const ATTACHMENT_DIR = 'appartman/documents';
const safeFileName = (value) => String(value || 'belge').replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 120);
const receiptPathFor = (row) => `${ATTACHMENT_DIR}/${safeFileName(`${row.id || row.docNo || 'receipt'}-${row.receiptImageName || row.docNo || 'makbuz.png'}`)}`;
const isValidReceiptPath = (value) => typeof value === 'string' && value.startsWith(`${ATTACHMENT_DIR}/`) && /^[A-Za-z0-9._/-]+$/.test(value) && !value.split('/').some((part) => !part || part === '.' || part === '..');
const readDataUrl = async (path) => {
  const { data } = await Filesystem.readFile({ path, directory: Directory.Data });
  return String(data).startsWith('data:') ? String(data) : `data:image/png;base64,${data}`;
};

const AppartmanBackup = {
  async saveBackup(json, fileName) {
    if (isAndroid) return Native.saveBackup({ json, fileName });
    const path = `APPartman/Yedekler/${safeFileName(fileName)}`;
    await Filesystem.writeFile({ path, data: json, directory: Directory.Documents, encoding: Encoding.UTF8, recursive: true });
    return { name: fileName };
  },
  async listBackups() {
    if (isAndroid) { const result = await Native.listBackups(); return result.files || []; }
    try {
      const result = await Filesystem.readdir({ path: 'APPartman/Yedekler', directory: Directory.Documents });
      return (result.files || []).filter((f) => f.type === 'file' && f.name.endsWith('.json')).map((f) => ({ name: f.name, modified: 0 }));
    } catch (error) {
      if (/not exist|does not exist|doesn't exist/i.test(String(error?.message || error))) return [];
      throw error;
    }
  },
  async readBackup(fileName) {
    if (isAndroid) { const result = await Native.readBackup({ fileName }); return result.json; }
    const result = await Filesystem.readFile({ path: `APPartman/Yedekler/${safeFileName(fileName)}`, directory: Directory.Documents, encoding: Encoding.UTF8 });
    return result.data;
  },
  async saveReceipt(dataUrl, fileName) {
    if (isAndroid) {
      const mimeType = String(dataUrl).match(/^data:([^;,]+)/)?.[1] || 'application/octet-stream';
      const result = await Native.publishToDownloads({ data: dataUrl, fileName, mimeType });
      return 'OK';
    }
    const path = `${ATTACHMENT_DIR}/${safeFileName(fileName)}`;
    await Filesystem.writeFile({ path, data: String(dataUrl).split(',').pop(), directory: Directory.Data, recursive: true });
    const { uri } = await Filesystem.getUri({ path, directory: Directory.Data });
    await Share.share({ title: fileName, url: uri, dialogTitle: 'Makbuzu paylaş veya Dosyalar’a kaydet' });
    return 'OK';
  },
  async publishBackup(json, fileName) {
    if (!isAndroid) {
      const path = `APPartman/Yedekler/${safeFileName(fileName)}`;
      await Filesystem.writeFile({ path, data: json, directory: Directory.Documents, encoding: Encoding.UTF8, recursive: true });
      const { uri } = await Filesystem.getUri({ path, directory: Directory.Documents });
      await Share.share({ title: fileName, url: uri, dialogTitle: 'Yedeği paylaş veya Dosyalar’a kaydet' });
      return { uri };
    }
    const chosen = localStorage.getItem('__appartman_backup_tree__');
    if (chosen) return Native.exportBackupToChosenFolder({ treeUri: chosen, json, fileName });
    const data = `data:application/json;base64,${btoa(unescape(encodeURIComponent(json)))}`;
    return Native.publishToDownloads({ data, fileName, mimeType: 'application/json' });
  },
  async chooseBackupFolder() {
    if (!isAndroid) throw new Error('iOS’ta Dosyalar uygulamasını paylaşım ekranından kullanın.');
    const result = await Native.chooseBackupFolder();
    localStorage.setItem('__appartman_backup_tree__', result.treeUri);
    return result;
  },
  async exportBackupToChosenFolder(json, fileName) {
    if (!isAndroid) throw new Error('iOS’ta yedeği Dosyalar uygulamasına kaydetmek için paylaşım ekranını kullanın.');
    const treeUri = localStorage.getItem('__appartman_backup_tree__');
    if (!treeUri) throw new Error('Önce kullanıcı tarafından bir hedef klasör seçin.');
    return Native.exportBackupToChosenFolder({ treeUri, json, fileName });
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
        rows.push({ row, path: receiptPathFor(row) });
      }
    });
    for (const { row, path } of rows) {
      const base64 = row.receiptImageData.replace(/^data:[^,]*;base64,/, '');
      await Filesystem.writeFile({ path, data: base64, directory: Directory.Data, recursive: true });
      row.receiptImageRef = path;
    }
    if (!rows.length) return;
    const durable = JSON.parse(localStorage.getItem('apt') || 'null');
    if (!durable) throw new Error('Kayıtlar belge taşıması sırasında okunamadı.');
    walkRecords(durable, (row) => {
      if (typeof row.receiptImageData === 'string' && row.receiptImageData.startsWith('data:')) {
        row.receiptImageRef = receiptPathFor(row);
        delete row.receiptImageData;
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
    await window.AppartmanBackup.chooseBackupFolder();
    window.showBackupMessage?.('Yedek hedef klasörü seçildi. Sonraki yedek bu klasöre kaydedilecek.', 'success');
  } catch (error) {
    window.showBackupMessage?.(error?.message || 'Hedef klasör seçilemedi.', 'error');
  }
};

if (!isAndroid) {
  const hideFolderPicker = () => document.querySelectorAll('[data-android-folder-picker]').forEach((node) => { node.hidden = true; });
  new MutationObserver(hideFolderPicker).observe(document.documentElement, { childList: true, subtree: true });
  hideFolderPicker();
}

if (Capacitor.isNativePlatform()) {
  App.addListener('backButton', () => window.__appBack?.());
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
