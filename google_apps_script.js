// google-script.gs

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([new Date(), data.name, data.email, data.message]);

  MailApp.sendEmail({
    to: 'YOUR_EMAIL@example.com', // Replace with your email
    subject: 'New Booking Inquiry - Jahdi’el Arrington',
    htmlBody: '<p><b>Name:</b> ' + data.name + '</p>' +
              '<p><b>Email:</b> ' + data.email + '</p>' +
              '<p><b>Message:</b> ' + data.message + '</p>'
  });

  return ContentService.createTextOutput(JSON.stringify({ result: 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}
