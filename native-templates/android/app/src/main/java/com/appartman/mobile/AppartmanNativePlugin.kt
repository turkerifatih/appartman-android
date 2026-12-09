package com.appartman.mobile

import android.content.ContentValues
import android.content.Intent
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
            call.resolve(JSObject().put("name", name).put("modified", target.lastModified()))
        } catch (e: Exception) { call.reject("Yedek kaydedilemedi: ${e.message}", e) }
    }

    @PluginMethod
    fun listBackups(call: PluginCall) {
        val rows = backupDir.listFiles()?.filter { it.isFile && it.name.endsWith(".json") }
            ?.sortedByDescending { it.lastModified() } ?: emptyList()
        val result = JSArray()
        rows.forEach { result.put(JSObject().put("name", it.name).put("modified", it.lastModified() / 1000)) }
        call.resolve(JSObject().put("files", result))
    }

    @PluginMethod
    fun readBackup(call: PluginCall) {
        try {
            val name = safeName(call.getString("fileName") ?: throw IllegalArgumentException("Dosya adı eksik."))
            val file = File(backupDir, name)
            if (!file.isFile) throw IllegalArgumentException("Yedek bulunamadı.")
            call.resolve(JSObject().put("json", file.readText(Charsets.UTF_8)))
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
    fun chooseBackupFolder(call: PluginCall) {
        val intent = Intent(Intent.ACTION_OPEN_DOCUMENT_TREE)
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
            call.resolve(JSObject().put("treeUri", uri.toString()))
        } catch (e: Exception) { call.reject("Seçilen klasör izni saklanamadı: ${e.message}", e) }
    }

    @PluginMethod
    fun exportBackupToChosenFolder(call: PluginCall) {
        try {
            val tree = Uri.parse(call.getString("treeUri") ?: throw IllegalArgumentException("Önce hedef klasör seçin."))
            val name = safeName(call.getString("fileName") ?: throw IllegalArgumentException("Dosya adı eksik."))
            val json = call.getString("json") ?: throw IllegalArgumentException("Yedek içeriği boş.")
            val parent = DocumentsContract.buildDocumentUriUsingTree(tree, DocumentsContract.getTreeDocumentId(tree))
            val doc = DocumentsContract.createDocument(context.contentResolver, parent, "application/json", name)
                ?: throw IllegalStateException("Seçilen klasörde dosya oluşturulamadı.")
            context.contentResolver.openOutputStream(doc, "w")!!.bufferedWriter(Charsets.UTF_8).use { it.write(json) }
            call.resolve(JSObject().put("uri", doc.toString()).put("name", name))
        } catch (e: Exception) { call.reject("Seçilen klasöre yedek yazılamadı: ${e.message}", e) }
    }

    private fun safeName(value: String): String {
        val name = value.substringAfterLast('/').substringAfterLast('\\').trim()
        require(name.isNotEmpty() && name != "." && name != ".." && name.matches(Regex("[A-Za-z0-9._-]{1,160}"))) { "Dosya adı geçersiz." }
        return name
    }
}
