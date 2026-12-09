const HEADERS = [
  "Timestamp",
  "Locale",
  "Source page",
  "Name",
  "Phone",
  "Email",
  "Message",
  "Product",
  "Pack size",
  "Channel",
];
const SHEET_NAME = "Leads";
const SPREADSHEET_TITLE = "Crest Website Leads";

function setup() {
  const sheet = getOrCreateSheet_();
  return sheet.getParent().getUrl();
}

function doPost(event) {
  if (!event || !event.postData || !event.postData.contents) {
    throw new Error("Request body is required.");
  }

  let payload;
  try {
    payload = JSON.parse(event.postData.contents);
  } catch (error) {
    console.error("Invalid lead request JSON", error);
    throw new Error("Request body must be valid JSON.");
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("Lead request must be a JSON object.");
  }
  if (!String(payload.name || "").trim()) {
    throw new Error("Lead name is required.");
  }
  if (!["whatsapp", "email"].includes(String(payload.channel || ""))) {
    throw new Error("Lead channel is invalid.");
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getOrCreateSheet_();
    sheet.appendRow([
      safeCell_(payload.timestamp || new Date().toISOString()),
      safeCell_(payload.locale),
      safeCell_(payload.sourcePage),
      safeCell_(payload.name),
      safeCell_(payload.phone),
      safeCell_(payload.email),
      safeCell_(payload.message),
      safeCell_(payload.product),
      safeCell_(payload.packSize),
      safeCell_(payload.channel),
    ]);
  } catch (error) {
    console.error("Could not append website enquiry", error);
    throw new Error("Could not save this enquiry.");
  } finally {
    lock.releaseLock();
  }

  return ContentService.createTextOutput("ok")
    .setMimeType(ContentService.MimeType.TEXT);
}

function getOrCreateSheet_() {
  const properties = PropertiesService.getScriptProperties();
  let spreadsheetId = properties.getProperty("LEADS_SPREADSHEET_ID");
  let spreadsheet;

  if (spreadsheetId) {
    spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  } else {
    spreadsheet = SpreadsheetApp.create(SPREADSHEET_TITLE);
    properties.setProperty("LEADS_SPREADSHEET_ID", spreadsheet.getId());
  }

  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function safeCell_(value) {
  const text = value == null ? "" : String(value).trim();
  return /^[=+\-@]/.test(text) ? `'${text}` : text;
}
