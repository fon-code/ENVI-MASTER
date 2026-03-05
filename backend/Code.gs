function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const action = payload.action;

    if (action === 'initAspectSheet') {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let sheet = ss.getSheetByName('Aspect_Impact');
      
      if (!sheet) {
        // Create new sheet
        sheet = ss.insertSheet('Aspect_Impact');
        
        // Define headers
        const headers = [
          'ID', 'Year', 'Department', 'Area', 'Activity', 'Type', 
          'Aspect', 'Impact', 'Condition', 'LO', 'LD', 'SC', 
          'LR', 'CR', 'Score', 'Level', 'Control', 'Significant'
        ];
        
        // Set headers and format
        const headerRange = sheet.getRange(1, 1, 1, headers.length);
        headerRange.setValues([headers]);
        headerRange.setFontWeight('bold');
        headerRange.setBackground('#CED9A7');
        headerRange.setFontColor('#2e402a');
        
        // Freeze top row
        sheet.setFrozenRows(1);
        
        // Auto-resize columns
        sheet.autoResizeColumns(1, headers.length);
      }
      
      return ContentService.createTextOutput(JSON.stringify({
        status: 'success',
        message: 'Sheet created and initialized successfully'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Handle other actions (read, write, etc.)
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: 'Unknown action'
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: 'success',
    message: 'ENVI Master API is running'
  })).setMimeType(ContentService.MimeType.JSON);
}
