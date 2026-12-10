package com.appartman.mobile

import android.content.ContentValues
import android.content.Intent
import android.graphics.BitmapFactory
import android.graphics.Paint
import android.graphics.Rect
import android.graphics.RectF
import android.graphics.pdf.PdfDocument
import android.net.Uri
import android.os.Build
import android.os.Environment
import android.provider.MediaStore
import android.provider.DocumentsContract
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.ActivityCallback
import com.getcapacitor.annotation.CapacitorPlugin
import androidx.core.content.FileProvider
import org.json.JSONArray
import java.io.File
import java.io.FileOutputStream
import java.util.Locale

@CapacitorPlugin(name = "AppartmanNative")
class AppartmanNativePlugin : Plugin() {
    private val backupDir: File by lazy {
        File(context.filesDir, "Appartman/backups").apply { mkdirs() }
    }

    @PluginMethod
    fun getBuildInfo(call: PluginCall) {
        call.resolve(JSObject().put("versionName", BuildConfig.VERSION_NAME).put("versionCode", BuildConfig.VERSION_CODE)
            .put("includeTests", BuildConfig.INCLUDE_TEST_MENU).put("platform", "android").put("api", Build.VERSION.SDK_INT))
    }

    @PluginMethod
    fun copyText(call: PluginCall) {
        try {
            val value = call.getString("text") ?: throw IllegalArgumentException("Kopyalanacak metin boş.")
            val clipboard = context.getSystemService(android.content.Context.CLIPBOARD_SERVICE) as android.content.ClipboardManager
            clipboard.setPrimaryClip(android.content.ClipData.newPlainText("APPartman", value))
            call.resolve(JSObject().put("copied", true))
        } catch (e: Exception) { call.reject("Metin panoya kopyalanamadı: ${e.message}", e) }
    }

    @PluginMethod
    fun exitApp(call: PluginCall) {
        activity?.runOnUiThread { activity?.finish() }
        call.resolve()
    }

    @PluginMethod
    fun saveBackup(call: PluginCall) {
        try {
            val name = safeName(call.getString("fileName") ?: throw IllegalArgumentException("Dosya adı eksik."))
            val json = call.getString("json") ?: throw IllegalArgumentException("Yedek içeriği boş.")
            val target = File(backupDir, name)
            val temp = File(backupDir, "$name.tmp")
            FileOutputStream(temp).use { it.write(json.toByteArray(Charsets.UTF_8)); it.fd.sync() }
            if (target.exists() && !target.delete()) throw IllegalStateException("Eski yedek değiştirilemedi.")
            if (!temp.renameTo(target)) throw IllegalStateException("Yedek dosyası tamamlanamadı.")
            val location = selectedLocation(call)
            if (location != null) writeShared(location.first, location.second, name, "application/json", json.toByteArray(Charsets.UTF_8))
            call.resolve(JSObject().put("name", name).put("modified", target.lastModified()).put("publicSaved", location != null))
        } catch (e: Exception) { call.reject("Yedek kaydedilemedi: ${e.message}", e) }
    }

    @PluginMethod
    fun listBackups(call: PluginCall) {
        try {
            val result = JSArray()
            val rows = linkedMapOf<String, Long>()
            backupDir.listFiles()?.filter { it.isFile && it.name.endsWith(".json") }?.forEach { rows[it.name] = it.lastModified() / 1000 }
            val location = selectedLocation(call)
            if (location != null) listShared(location.first, location.second).forEach { (name, modified) -> rows[name] = modified }
            rows.entries.sortedByDescending { it.value }.forEach { (name, modified) -> result.put(JSObject().put("name", name).put("modified", modified)) }
            call.resolve(JSObject().put("files", result))
        } catch (e: Exception) { call.reject("Telefon/APPartman klasörü okunamadı: ${e.message}", e) }
    }

    @PluginMethod
    fun readBackup(call: PluginCall) {
        try {
            val name = safeName(call.getString("fileName") ?: throw IllegalArgumentException("Dosya adı eksik."))
            val file = File(backupDir, name)
            val json = if (file.isFile) file.readText(Charsets.UTF_8) else {
                val location = selectedLocation(call) ?: throw IllegalArgumentException("Yedek bulunamadı. Telefon/APPartman klasörünü seçin.")
                readShared(location.first, location.second, name)
            }
            call.resolve(JSObject().put("json", json))
        } catch (e: Exception) { call.reject("Yedek okunamadı: ${e.message}", e) }
    }

    @PluginMethod
    fun publishToDownloads(call: PluginCall) {
        try {
            val name = safeName(call.getString("fileName") ?: throw IllegalArgumentException("Dosya adı eksik."))
            val mime = call.getString("mimeType") ?: "application/octet-stream"
            val encoded = call.getString("data") ?: throw IllegalArgumentException("Dosya içeriği boş.")
            val bytes = android.util.Base64.decode(encoded.substringAfter(",", encoded), android.util.Base64.DEFAULT)
            val resolver = context.contentResolver
            val values = ContentValues().apply {
                put(MediaStore.MediaColumns.DISPLAY_NAME, name)
                put(MediaStore.MediaColumns.MIME_TYPE, mime)
                if (Build.VERSION.SDK_INT >= 29) put(MediaStore.MediaColumns.RELATIVE_PATH, "${Environment.DIRECTORY_DOWNLOADS}/APPartman")
            }
            val collection = if (Build.VERSION.SDK_INT >= 29) MediaStore.Downloads.EXTERNAL_CONTENT_URI
                else MediaStore.Files.getContentUri("external")
            val uri = resolver.insert(collection, values) ?: throw IllegalStateException("İndirilenler kaydı oluşturulamadı.")
            try { resolver.openOutputStream(uri, "w")!!.use { it.write(bytes) } }
            catch (e: Exception) { resolver.delete(uri, null, null); throw e }
            call.resolve(JSObject().put("uri", uri.toString()).put("name", name))
        } catch (e: Exception) { call.reject("Dosya İndirilenler'e kaydedilemedi: ${e.message}", e) }
    }

    @PluginMethod
    fun savePdfAndOpen(call: PluginCall) {
        var bitmap: android.graphics.Bitmap? = null
        try {
            val name = safeName(call.getString("fileName") ?: throw IllegalArgumentException("PDF dosya adı eksik."))
            require(name.lowercase(Locale.ROOT).endsWith(".pdf")) { "Dosya adı .pdf ile bitmelidir." }
            val encoded = call.getString("data") ?: throw IllegalArgumentException("Belge görseli boş.")
            val raw = android.util.Base64.decode(encoded.substringAfter(",", encoded), android.util.Base64.DEFAULT)
            bitmap = BitmapFactory.decodeByteArray(raw, 0, raw.size) ?: throw IllegalArgumentException("Belge görseli okunamadı.")

            // A4 portrait PDF; tall statements are split across pages without cropping.
            val pageWidth = 595
            val pageHeight = 842
            val margin = 20f
            val contentWidth = pageWidth - margin * 2
            val contentHeight = pageHeight - margin * 2
            val scale = contentWidth / bitmap.width.toFloat()
            val sourcePageHeight = (contentHeight / scale).toInt().coerceAtLeast(1)
            val pageCount = kotlin.math.ceil(bitmap.height.toDouble() / sourcePageHeight).toInt().coerceAtLeast(1)
            val pdf = PdfDocument()
            val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
            for (index in 0 until pageCount) {
                val top = index * sourcePageHeight
                val bottom = (top + sourcePageHeight).coerceAtMost(bitmap.height)
                val source = Rect(0, top, bitmap.width, bottom)
                val destBottom = margin + (bottom - top) * scale
                val destination = RectF(margin, margin, pageWidth - margin, destBottom)
                val info = PdfDocument.PageInfo.Builder(pageWidth, pageHeight, index + 1).create()
                val page = pdf.startPage(info)
                page.canvas.drawColor(android.graphics.Color.WHITE)
                page.canvas.drawBitmap(bitmap, source, destination, paint)
                pdf.finishPage(page)
            }
            val output = java.io.ByteArrayOutputStream()
            pdf.writeTo(output)
            pdf.close()
            val bytes = output.toByteArray()

            val location = selectedLocation(call)
            val savedUri = if (location != null) {
                writeShared(location.first, location.second, name, "application/pdf", bytes)
            } else {
                val values = ContentValues().apply {
                    put(MediaStore.MediaColumns.DISPLAY_NAME, name)
                    put(MediaStore.MediaColumns.MIME_TYPE, "application/pdf")
                    if (Build.VERSION.SDK_INT >= 29) put(MediaStore.MediaColumns.RELATIVE_PATH, "${Environment.DIRECTORY_DOWNLOADS}/APPartman")
                }
                val collection = if (Build.VERSION.SDK_INT >= 29) MediaStore.Downloads.EXTERNAL_CONTENT_URI else MediaStore.Files.getContentUri("external")
                val uri = context.contentResolver.insert(collection, values) ?: throw IllegalStateException("PDF depolama alanı oluşturulamadı.")
                try { context.contentResolver.openOutputStream(uri, "w")!!.use { it.write(bytes) } }
                catch (e: Exception) { context.contentResolver.delete(uri, null, null); throw e }
                uri
            }

            // Use a FileProvider cache URI for reliable read permission to external PDF viewers.
            val openFile = File(context.cacheDir, "${System.currentTimeMillis()}-$name")
            openFile.writeBytes(bytes)
            val contentUri = FileProvider.getUriForFile(context, "${context.packageName}.fileprovider", openFile)
            try {
                openWithLocalViewer(contentUri, "application/pdf")
                call.resolve(JSObject().put("uri", savedUri.toString()).put("name", name).put("opened", true).put("pages", pageCount))
            } catch (_: android.content.ActivityNotFoundException) {
                call.resolve(JSObject().put("uri", savedUri.toString()).put("name", name).put("opened", false).put("pages", pageCount))
            }
        } catch (e: Exception) {
            call.reject("PDF kaydedilemedi veya açılamadı: ${e.message}", e)
        } finally {
            bitmap?.recycle()
        }
    }

    @PluginMethod
    fun openDocumentAndView(call: PluginCall) {
        try {
            val name = safeName(call.getString("fileName") ?: throw IllegalArgumentException("Belge dosya adı eksik."))
            val encoded = call.getString("data") ?: throw IllegalArgumentException("Belge içeriği boş.")
            val dataMime = Regex("^data:([^;,]+)").find(encoded)?.groupValues?.get(1)
            val mime = (call.getString("mimeType") ?: dataMime ?: "application/pdf").lowercase(Locale.ROOT)
            require(mime == "application/pdf" || mime.startsWith("image/")) {
                "Yalnızca PDF veya görsel belgeler açılabilir."
            }
            val bytes = android.util.Base64.decode(encoded.substringAfter(",", encoded), android.util.Base64.DEFAULT)
            require(bytes.isNotEmpty()) { "Belge dosyası boş." }

            // Open the archived app copy through cache. Viewing must not rewrite or relocate it.
            val openFile = File(context.cacheDir, "${System.currentTimeMillis()}-$name")
            openFile.writeBytes(bytes)
            val contentUri = FileProvider.getUriForFile(context, "${context.packageName}.fileprovider", openFile)
            try {
                openWithLocalViewer(contentUri, mime)
                call.resolve(JSObject().put("uri", contentUri.toString()).put("name", name).put("opened", true))
            } catch (_: android.content.ActivityNotFoundException) {
                call.reject("Bu cihazda PDF veya görsel dosyalarını açabilecek yerel bir uygulama bulunamadı.")
            }
        } catch (e: Exception) {
            call.reject("Belge yerel görüntüleyicide açılamadı: ${e.message}", e)
        }
    }

    private fun openWithLocalViewer(uri: Uri, mime: String) {
        val intent = Intent(Intent.ACTION_VIEW).apply {
            setDataAndType(uri, mime)
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        val browserPackages = setOf(
            "com.android.chrome", "com.chrome.beta", "com.chrome.dev", "com.chrome.canary",
            "com.sec.android.app.sbrowser", "org.mozilla.firefox", "org.mozilla.firefox_beta",
            "com.microsoft.emmx", "com.brave.browser", "com.opera.browser", "com.opera.mini.native",
            "com.vivaldi.browser", "com.duckduckgo.mobile.android", "com.yandex.browser",
            "com.amazon.cloud9", "com.kiwibrowser.browser"
        )
        val viewers = context.packageManager.queryIntentActivities(intent, 0)
            .map { it.activityInfo.packageName }
            .filterNot { it in browserPackages }
            .distinct()
        if (viewers.isEmpty()) throw android.content.ActivityNotFoundException("Yerel dosya görüntüleyicisi bulunamadı.")
        val preferred = context.packageManager.resolveActivity(intent, android.content.pm.PackageManager.MATCH_DEFAULT_ONLY)
        val preferredPackage = preferred?.activityInfo?.packageName
        val isResolver = preferred?.activityInfo?.name?.contains("ResolverActivity", ignoreCase = true) == true
        if (!isResolver && preferredPackage != null && preferredPackage in viewers) {
            intent.setPackage(preferredPackage)
            activity?.startActivity(intent) ?: context.startActivity(intent)
            return
        }
        if (viewers.size == 1) {
            intent.setPackage(viewers.first())
            activity?.startActivity(intent) ?: context.startActivity(intent)
            return
        }
        val explicit = viewers.map { Intent(intent).setPackage(it) }
        val chooser = Intent.createChooser(explicit.first(), "Dosyayı aç").apply {
            putExtra(Intent.EXTRA_INITIAL_INTENTS, explicit.drop(1).toTypedArray())
        }
        activity?.startActivity(chooser) ?: context.startActivity(chooser)
    }

    @PluginMethod
    fun chooseBackupFolder(call: PluginCall) {
        val intent = Intent(Intent.ACTION_OPEN_DOCUMENT_TREE)
        if (Build.VERSION.SDK_INT >= 26) intent.putExtra(DocumentsContract.EXTRA_INITIAL_URI,
            DocumentsContract.buildRootUri("com.android.externalstorage.documents", "primary"))
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION or Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION)
        startActivityForResult(call, intent, "backupFolderResult")
    }

    @ActivityCallback
    fun backupFolderResult(call: PluginCall?, result: androidx.activity.result.ActivityResult) {
        if (call == null) return
        val uri: Uri? = result.data?.data
        if (result.resultCode != android.app.Activity.RESULT_OK || uri == null) { call.reject("Klasör seçimi iptal edildi."); return }
        try {
            val flags = result.data?.flags ?: 0
            context.contentResolver.takePersistableUriPermission(uri, flags and (Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION))
            val folderId = ensureAppFolder(uri)
            call.resolve(JSObject().put("treeUri", uri.toString()).put("folderId", folderId)
                .put("displayPath", if (DocumentsContract.getTreeDocumentId(uri).startsWith("primary:")) "Telefon/APPartman" else "Seçilen konum/APPartman"))
        } catch (e: Exception) { call.reject("Seçilen klasör izni saklanamadı: ${e.message}", e) }
    }

    @PluginMethod
    fun exportBackupToChosenFolder(call: PluginCall) {
        try {
            val name = safeName(call.getString("fileName") ?: throw IllegalArgumentException("Dosya adı eksik."))
            val json = call.getString("json") ?: throw IllegalArgumentException("Yedek içeriği boş.")
            val location = selectedLocation(call) ?: throw IllegalArgumentException("Önce Telefon/APPartman hedef klasörünü seçin.")
            val uri = writeShared(location.first, location.second, name, "application/json", json.toByteArray(Charsets.UTF_8))
            call.resolve(JSObject().put("uri", uri.toString()).put("name", name))
        } catch (e: Exception) { call.reject("Seçilen klasöre yedek yazılamadı: ${e.message}", e) }
    }

    @PluginMethod
    fun publishFileToChosenFolder(call: PluginCall) {
        try {
            val name = safeName(call.getString("fileName") ?: throw IllegalArgumentException("Dosya adı eksik."))
            val mime = call.getString("mimeType") ?: "application/octet-stream"
            val encoded = call.getString("data") ?: throw IllegalArgumentException("Dosya içeriği boş.")
            val bytes = android.util.Base64.decode(encoded.substringAfter(",", encoded), android.util.Base64.DEFAULT)
            val location = selectedLocation(call) ?: throw IllegalArgumentException("Önce Telefon/APPartman hedef klasörünü seçin.")
            val uri = writeShared(location.first, location.second, name, mime, bytes)
            call.resolve(JSObject().put("uri", uri.toString()).put("name", name))
        } catch (e: Exception) { call.reject("Dosya Telefon/APPartman klasörüne kaydedilemedi: ${e.message}", e) }
    }

    private fun selectedLocation(call: PluginCall): Pair<Uri, String>? {
        val tree = call.getString("treeUri")?.takeIf { it.isNotBlank() } ?: return null
        val uri = Uri.parse(tree)
        val folderId = call.getString("folderId")?.takeIf { it.isNotBlank() } ?: ensureAppFolder(uri)
        return uri to folderId
    }

    private fun ensureAppFolder(tree: Uri): String {
        val selectedId = DocumentsContract.getTreeDocumentId(tree)
        val selectedUri = DocumentsContract.buildDocumentUriUsingTree(tree, selectedId)
        val selectedName = displayName(selectedUri)
        val selectedPath = selectedId.substringAfter(':', selectedId).trimEnd('/')
        // Some document providers return an empty display name for a selected tree root.
        // The document ID still carries the primary storage path; recognize APPartman there
        // so selecting Telefon/APPartman never creates Telefon/APPartman/APPartman.
        if (selectedName.equals("APPartman", ignoreCase = true) || selectedPath.substringAfterLast('/').equals("APPartman", ignoreCase = true)) return selectedId
        val existing = findChild(tree, selectedId, "APPartman", DocumentsContract.Document.MIME_TYPE_DIR)
        if (existing != null) return existing
        val created = DocumentsContract.createDocument(context.contentResolver, selectedUri, DocumentsContract.Document.MIME_TYPE_DIR, "APPartman")
            ?: throw IllegalStateException("APPartman klasörü seçilen konumda oluşturulamadı.")
        return DocumentsContract.getDocumentId(created)
    }

    private fun displayName(uri: Uri): String = context.contentResolver.query(uri,
        arrayOf(DocumentsContract.Document.COLUMN_DISPLAY_NAME), null, null, null)?.use { cursor ->
        if (cursor.moveToFirst()) cursor.getString(0) ?: "" else ""
    } ?: ""

    private fun findChild(tree: Uri, parentId: String, name: String, mime: String? = null): String? {
        val children = DocumentsContract.buildChildDocumentsUriUsingTree(tree, parentId)
        return context.contentResolver.query(children, arrayOf(DocumentsContract.Document.COLUMN_DOCUMENT_ID,
            DocumentsContract.Document.COLUMN_DISPLAY_NAME, DocumentsContract.Document.COLUMN_MIME_TYPE), null, null, null)?.use { cursor ->
            val idCol = cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_DOCUMENT_ID)
            val nameCol = cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_DISPLAY_NAME)
            val mimeCol = cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_MIME_TYPE)
            while (cursor.moveToNext()) if (cursor.getString(nameCol) == name && (mime == null || cursor.getString(mimeCol) == mime)) return@use cursor.getString(idCol)
            null
        }
    }

    private fun listShared(tree: Uri, folderId: String): List<Pair<String, Long>> {
        val children = DocumentsContract.buildChildDocumentsUriUsingTree(tree, folderId)
        val rows = mutableListOf<Pair<String, Long>>()
        context.contentResolver.query(children, arrayOf(DocumentsContract.Document.COLUMN_DOCUMENT_ID,
            DocumentsContract.Document.COLUMN_DISPLAY_NAME, DocumentsContract.Document.COLUMN_MIME_TYPE,
            DocumentsContract.Document.COLUMN_LAST_MODIFIED), null, null, null)?.use { cursor ->
            val nameCol = cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_DISPLAY_NAME)
            val mimeCol = cursor.getColumnIndexOrThrow(DocumentsContract.Document.COLUMN_MIME_TYPE)
            val modifiedCol = cursor.getColumnIndex(DocumentsContract.Document.COLUMN_LAST_MODIFIED)
            while (cursor.moveToNext()) {
                val name = cursor.getString(nameCol) ?: continue
                if (cursor.getString(mimeCol) == "application/json" && name.endsWith(".json"))
                    rows += name to (if (modifiedCol >= 0 && !cursor.isNull(modifiedCol)) cursor.getLong(modifiedCol) / 1000 else 0L)
            }
        }
        return rows
    }

    private fun readShared(tree: Uri, folderId: String, name: String): String {
        val id = findChild(tree, folderId, name) ?: throw IllegalArgumentException("Telefon/APPartman içinde bu yedek bulunamadı.")
        val uri = DocumentsContract.buildDocumentUriUsingTree(tree, id)
        return context.contentResolver.openInputStream(uri)?.bufferedReader(Charsets.UTF_8)?.use { it.readText() }
            ?: throw IllegalStateException("Yedek dosyası okunamadı.")
    }

    private fun writeShared(tree: Uri, folderId: String, name: String, mime: String, bytes: ByteArray): Uri {
        findChild(tree, folderId, name)?.let { existing -> DocumentsContract.deleteDocument(context.contentResolver, DocumentsContract.buildDocumentUriUsingTree(tree, existing)) }
        val parent = DocumentsContract.buildDocumentUriUsingTree(tree, folderId)
        val uri = DocumentsContract.createDocument(context.contentResolver, parent, mime, name)
            ?: throw IllegalStateException("Telefon/APPartman içinde dosya oluşturulamadı.")
        try { context.contentResolver.openOutputStream(uri, "w")?.use { it.write(bytes) }
            ?: throw IllegalStateException("Dosya akışı açılamadı.") }
        catch (e: Exception) { DocumentsContract.deleteDocument(context.contentResolver, uri); throw e }
        return uri
    }

    private fun safeName(value: String): String {
        val name = value.substringAfterLast('/').substringAfterLast('\\').trim()
        require(name.isNotEmpty() && name != "." && name != ".." && name.matches(Regex("[A-Za-z0-9._-]{1,160}"))) { "Dosya adı geçersiz." }
        return name
    }
}
