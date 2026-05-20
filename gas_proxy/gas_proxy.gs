/**
 * Google Apps Script - API File Exporter (Base64 Only)
 * All requests return JSON format, including Base64-encoded file content.
 */

function doGet(e) {
  var targetUrl = e.parameter.url;

  if (!targetUrl) {
    return createJsonResponse({ 
      success: false, 
      error: "未提供 url 參數！請帶上 ?url=..." 
    });
  }

  try {
    targetUrl = decodeURIComponent(targetUrl);

    // 1. Send the request with UrlFetchApp (using script executor permissions)
    var response = UrlFetchApp.fetch(targetUrl, {
      headers: {
        'Authorization': 'Bearer ' + ScriptApp.getOAuthToken()
      },
      muteHttpExceptions: true
    });

    var responseCode = response.getResponseCode();
    if (responseCode !== 200) {
      return createJsonResponse({ 
        success: false, 
        error: "存取檔案失敗，HTTP 狀態碼: " + responseCode 
      });
    }

    // 2. Get the binary file Blob and convert it to Base64
    var blob = response.getBlob();
    var bytes = blob.getBytes();
    var base64Data = Utilities.base64Encode(bytes);
    var mimeType = blob.getContentType();
    var fileName = blob.getName() || "export_file";
    
    // Auto-correct filename
    fileName = sanitizeFileName(fileName, targetUrl, mimeType);

    // 3. Return JSON in a unified format
    return createJsonResponse({
      success: true,
      fileName: fileName,
      mimeType: mimeType,
      fileSize: bytes.length,
      base64: base64Data
    });

  } catch (err) {
    return createJsonResponse({ 
      success: false, 
      error: err.toString() 
    });
  }
}

/**
 * Helper function: Wrap JSON output in a unified format
 */
function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Helper function: Optimize downloaded filename and extension (original logic preserved)
 */
function sanitizeFileName(fileName, url, mimeType) {
  if (fileName.indexOf('.') !== -1 && !fileName.endsWith('export')) {
    return fileName;
  }

  if (url.includes('format=xlsx') || mimeType.includes('vnd.openxmlformats-officedocument.spreadsheetml.sheet')) {
    return fileName.replace(/\.[^/.]+$/, "") + ".xlsx";
  } else if (url.includes('format=pdf') || mimeType.includes('pdf')) {
    return fileName.replace(/\.[^/.]+$/, "") + ".pdf";
  } else if (url.includes('format=csv') || mimeType.includes('csv')) {
    return fileName.replace(/\.[^/.]+$/, "") + ".csv";
  }
  return fileName;
}

function dummyAuthorizationTrigger() {
  DriveApp.getRootFolder();
}