const SHEET_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbyuDKZvF8e10ESusNWskSYT6i9lttEfl3CdXXLTHKSv3QydrFwcAhzSL1SkQB3qPPcHxQ/exec'

export async function sendToSheet(formName, data) {
  if (!SHEET_WEBHOOK_URL || SHEET_WEBHOOK_URL.includes('PASTE_YOUR_APPS_SCRIPT_ID_HERE')) {
    // Sheet URL not configured yet; skip silently
    return
  }

  try {
    const payload = {
      submissionId: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      formName,
      ...data,
    }

    // URL-encoded POST (no preflight). Apps Script must read e.postData.contents — e.parameter.payload truncates large payloads (e.g. base64 files).
    const body = new URLSearchParams()
    body.append('payload', JSON.stringify(payload))
    await fetch(SHEET_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body,
    })
  } catch (err) {
    // Do not block the user flow if Sheets logging fails
    console.error('Failed to send form data to Google Sheet', err)
  }
}

