import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const platform = process.argv[2];
if (!['android', 'ios'].includes(platform)) throw new Error('Use: node scripts/prepare-native.mjs android|ios');
const platformRoot = path.join(root, platform);
const templateRoot = path.join(root, 'native-templates', platform);
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';

if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) throw new Error('Run an APPartman build mode first so dist/index.html exists.');
if (!fs.existsSync(platformRoot)) execFileSync(npx, ['cap', 'add', platform], { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' });

if (platform === 'android') {
  const appRoot = path.join(platformRoot, 'app');
  for (const file of ['build.gradle', 'proguard-rules.pro']) {
    fs.copyFileSync(path.join(templateRoot, 'app', file), path.join(appRoot, file));
  }
  fs.copyFileSync(path.join(templateRoot, 'app', 'src/main/AndroidManifest.xml'), path.join(appRoot, 'src/main/AndroidManifest.xml'));
  fs.mkdirSync(path.join(appRoot, 'src/main/java/com/appartman/mobile'), { recursive: true });
  fs.copyFileSync(path.join(templateRoot, 'app', 'src/main/java/com/appartman/mobile/MainActivity.java'), path.join(appRoot, 'src/main/java/com/appartman/mobile/MainActivity.java'));
  fs.copyFileSync(path.join(templateRoot, 'app', 'src/main/java/com/appartman/mobile/AppartmanNativePlugin.kt'), path.join(appRoot, 'src/main/java/com/appartman/mobile/AppartmanNativePlugin.kt'));
  fs.mkdirSync(path.join(appRoot, 'src/main/res/values'), { recursive: true });
  fs.copyFileSync(path.join(templateRoot, 'app/src/main/res/values/styles.xml'), path.join(appRoot, 'src/main/res/values/styles.xml'));
  fs.copyFileSync(path.join(templateRoot, 'app/src/main/res/values/strings.xml'), path.join(appRoot, 'src/main/res/values/strings.xml'));
  // Capacitor Share uses AndroidX FileProvider. The source template can be
  // omitted when files are uploaded individually from a phone, so always
  // create the resource from a known-good fallback instead of failing ENOENT.
  const xmlRoot = path.join(appRoot, 'src/main/res/xml');
  fs.mkdirSync(xmlRoot, { recursive: true });
  const sourcePaths = path.join(templateRoot, 'app/src/main/res/xml/file_paths.xml');
  const targetPaths = path.join(xmlRoot, 'file_paths.xml');
  const fallbackPaths = `<?xml version="1.0" encoding="utf-8"?>\n<paths xmlns:android="http://schemas.android.com/apk/res/android">\n    <cache-path name="shared_cache" path="." />\n    <files-path name="shared_files" path="." />\n    <external-cache-path name="shared_external_cache" path="." />\n    <external-files-path name="shared_external_files" path="." />\n</paths>\n`;
  fs.writeFileSync(targetPaths, fs.existsSync(sourcePaths) ? fs.readFileSync(sourcePaths) : fallbackPaths);

  // Keep the FileProvider in the final app manifest, with the exact authority
  // Capacitor Share resolves for both internal (.test) and production builds.
  const manifestPath = path.join(appRoot, 'src/main/AndroidManifest.xml');
  let manifest = fs.readFileSync(manifestPath, 'utf8');
  if (!manifest.includes('androidx.core.content.FileProvider')) {
    const provider = `\n        <provider android:name="androidx.core.content.FileProvider" android:authorities="${'${applicationId}'}.fileprovider" android:exported="false" android:grantUriPermissions="true">\n            <meta-data android:name="android.support.FILE_PROVIDER_PATHS" android:resource="@xml/file_paths" />\n        </provider>\n`;
    manifest = manifest.replace('</application>', `${provider}    </application>`);
  } else if (!manifest.includes('android.support.FILE_PROVIDER_PATHS')) {
    manifest = manifest.replace(/(<provider[^>]*android:name=\"androidx\.core\.content\.FileProvider\"[\s\S]*?>)/, `$1\n            <meta-data android:name="android.support.FILE_PROVIDER_PATHS" android:resource="@xml/file_paths" />`);
  }
  fs.writeFileSync(manifestPath, manifest);
  // Use a project-specific drawable name so Capacitor's generated launcher
  // mipmaps/adaptive icon cannot override the supplied APPartman artwork.
  const launcherIcons = path.join(appRoot, 'src/main/res/drawable-nodpi');
  fs.mkdirSync(launcherIcons, { recursive: true });
  fs.copyFileSync(path.join(root, 'assets/appartman-icon.png'), path.join(launcherIcons, 'appartman_launcher.png'));
  for (const file of ['build.gradle', 'variables.gradle', 'gradle.properties']) fs.copyFileSync(path.join(templateRoot, file), path.join(platformRoot, file));
  // Capacitor/Gradle variants may resolve variables.gradle relative to the
  // app module (android/app), not only the Android project root. Keep both
  // locations populated so a clean GitHub Actions build is deterministic.
  fs.copyFileSync(path.join(templateRoot, 'variables.gradle'), path.join(appRoot, 'variables.gradle'));
  const wrapperProps = path.join(platformRoot, 'gradle/wrapper/gradle-wrapper.properties');
  fs.mkdirSync(path.dirname(wrapperProps), { recursive: true });
  fs.copyFileSync(path.join(templateRoot, 'gradle/wrapper/gradle-wrapper.properties'), wrapperProps);
} else {
  const appRoot = path.join(platformRoot, 'App', 'App');
  const plist = path.join(appRoot, 'Info.plist');
  if (fs.existsSync(plist)) {
    let text = fs.readFileSync(plist, 'utf8');
    const settings = '\n\t<key>UIFileSharingEnabled</key><true/>\n\t<key>LSSupportsOpeningDocumentsInPlace</key><true/>\n';
    if (!text.includes('<key>UIFileSharingEnabled</key>')) text = text.replace('</dict>', `${settings}</dict>`);
    fs.writeFileSync(plist, text);
  }
  const projectFile = path.join(platformRoot, 'App', 'App.xcodeproj', 'project.pbxproj');
  if (fs.existsSync(projectFile)) {
    let text = fs.readFileSync(projectFile, 'utf8').replace(/PRODUCT_BUNDLE_IDENTIFIER = [^;]+;/g, 'PRODUCT_BUNDLE_IDENTIFIER = com.appartman.mobile;');
    text = text.replace(/MARKETING_VERSION = [^;]+;/g, 'MARKETING_VERSION = 2.0.6;').replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, 'CURRENT_PROJECT_VERSION = 20600;');
    fs.writeFileSync(projectFile, text);
  }
}

execFileSync(npx, ['cap', 'sync', platform], { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' });
if (platform === 'android') {
  const appRoot = path.join(root, 'android', 'app');
  // Capacitor sync can normalize generated Gradle files. Reapply the
  // project-owned templates afterwards so flavors and build variants remain
  // deterministic in clean CI builds.
  fs.copyFileSync(path.join(templateRoot, 'build.gradle'), path.join(platformRoot, 'build.gradle'));
  fs.copyFileSync(path.join(templateRoot, 'app', 'build.gradle'), path.join(appRoot, 'build.gradle'));
  fs.copyFileSync(path.join(templateRoot, 'variables.gradle'), path.join(platformRoot, 'variables.gradle'));
  fs.copyFileSync(path.join(templateRoot, 'variables.gradle'), path.join(appRoot, 'variables.gradle'));
  fs.copyFileSync(path.join(templateRoot, 'gradle.properties'), path.join(platformRoot, 'gradle.properties'));
  const pathsFile = path.join(appRoot, 'src/main/res/xml/file_paths.xml');
  const manifestFile = path.join(appRoot, 'src/main/AndroidManifest.xml');
  if (!fs.existsSync(pathsFile)) throw new Error('Android paylaşım ayarı eksik: res/xml/file_paths.xml oluşturulamadı.');
  const finalManifest = fs.readFileSync(manifestFile, 'utf8');
  if (!finalManifest.includes('androidx.core.content.FileProvider') || !finalManifest.includes('android.support.FILE_PROVIDER_PATHS') || !finalManifest.includes('@xml/file_paths')) {
    throw new Error('Android paylaşım ayarı eksik: FileProvider meta-data AndroidManifest.xml içinde bulunamadı.');
  }
}
console.log(`Prepared Capacitor ${platform} project. Review and build it on its supported host.`);
