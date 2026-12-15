/**
 * Dubai Beauty Center leads webhook.
 * Sheet: https://docs.google.com/spreadsheets/d/1A3-Xxd6DuRr_XuNZMcQKZIChGp9_q0xGtsI5_weghCU/edit
 *
 * Setup (2 minutes, in the Google account that owns the sheet):
 * 1. Open the sheet, Extensions > Apps Script, paste this file.
 * 2. Set TOKEN below to a long random string, and NOTIFY_EMAIL to Ewelina's email.
 * 3. Deploy > New deployment > Web app > Execute as: Me, Access: Anyone.
 * 4. Copy the web app URL into Vercel env LEADS_WEBHOOK_URL,
 *    the same TOKEN into LEADS_TOKEN, and choose ADMIN_PASSWORD.
 */
const TOKEN = "CHANGE_ME_LONG_RANDOM_STRING";
const NOTIFY_EMAIL = "CHANGE_ME_EWELINA_EMAIL";
const PRIORITY_SCORE = 65;

function doPost(e) {
  const payload = JSON.parse(e.postData.contents);
  if (payload.token !== TOKEN) return json({ ok: false, error: "bad token" });
  const lead = payload.lead;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let priority = false;

  if (lead.type === "training") {
    priority = Number(lead.score || 0) >= PRIORITY_SCORE;
    ss.getSheetByName("Training Leads").appendRow([
      lead.date, "New", lead.score, lead.tier, lead.name, lead.phone, lead.email,
      lead.instagram || "", lead.profession, lead.experience, lead.topic,
      lead.practice, lead.clients, lead.timeline, lead.financing, lead.source || "website", "",
    ]);
    if (priority && NOTIFY_EMAIL.indexOf("@") > 0) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: "Priority Dubai Academy lead: " + lead.name + " (" + lead.score + "/100)",
        body: [
          "New priority training lead from the website funnel.",
          "",
          "Name: " + lead.name,
          "Phone: " + lead.phone,
          "Email: " + lead.email,
          "Instagram: " + (lead.instagram || "-"),
          "Profession: " + lead.profession,
          "Experience: " + lead.experience,
          "Topic: " + lead.topic,
          "Practice: " + lead.practice + ", clients/month: " + lead.clients,
          "Timeline: " + lead.timeline + ", financing: " + lead.financing,
          "Score: " + lead.score + "/100 (" + lead.tier + ")",
          "",
          "Sheet: " + ss.getUrl(),
        ].join("\n"),
      });
    }
  } else {
    ss.getSheetByName("Patient Leads").appendRow([
      lead.date, "New", lead.name || "", lead.phone || "", lead.concern, lead.effect,
      lead.downtime, lead.budget, lead.recommendation, lead.price, lead.source || "website", "",
    ]);
  }
  return json({ ok: true, priority: priority });
}

function doGet(e) {
  if (e.parameter.token !== TOKEN) return json({ ok: false, error: "bad token" });
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return json({
    ok: true,
    training: rows(ss.getSheetByName("Training Leads")),
    patient: rows(ss.getSheetByName("Patient Leads")),
  });
}

function rows(sheet) {
  const values = sheet.getDataRange().getValues();
  const headers = values.shift();
  return values
    .filter(function (r) { return r.join("").trim() !== ""; })
    .map(function (r) {
      const obj = {};
      headers.forEach(function (h, i) { obj[h] = r[i]; });
      return obj;
    })
    .reverse()
    .slice(0, 200);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
