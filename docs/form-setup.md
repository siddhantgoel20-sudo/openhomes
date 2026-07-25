# Connecting the enquiry form to Google Sheets

About 10 minutes, one time.

---

## 1. Create the sheet

1. Go to **sheets.google.com** → **Blank spreadsheet**
2. Name it `Open Homes — Enquiries`

That's all — the script creates the tab and headers itself on the first submission.

---

## 2. Add the script

1. In that sheet: **Extensions → Apps Script**
2. Delete whatever is in `Code.gs`
3. Open `docs/form-backend.gs` from this repo, copy everything, paste it in
4. At the top of the script, set:
   ```js
   var NOTIFY_EMAIL = 'youremail@gmail.com';
   ```
   Leave it as `''` if you don't want an email every time someone enquires.
5. Click the **save** icon

---

## 3. Deploy it

1. Click **Deploy → New deployment**
2. Click the gear icon next to "Select type" → choose **Web app**
3. Set:
   - **Description:** `Open Homes enquiry form`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Click **Deploy**
5. Google will ask you to authorise. Click through: **Review permissions** → pick your account → **Advanced** → **Go to (project name)** → **Allow**

   > The "unverified app" warning is expected. It's your own script running in your own account.

6. Copy the **Web app URL**. It looks like:
   ```
   https://script.google.com/macros/s/AKfycb.../exec
   ```

---

## 4. Connect it to the site

Open `assets/js/data.js` and paste the URL:

```js
formEndpoint: "https://script.google.com/macros/s/AKfycb.../exec"
```

Commit and push. Done.

---

## 5. Test it

1. Go to `openhomes.co.in/contact/`
2. Fill the form with your own details and send
3. Check the sheet — a row should appear within a few seconds
4. Attach a small PDF and send again — a Drive link should appear in the **Floor plan** column

---

## What you get per enquiry

| Column | |
|---|---|
| Received | timestamp |
| Name, Phone, Email | contact details |
| Location, Property type, Area | the property |
| New or renovation, Start date, Budget | timing and money |
| Package, Reference URL | what they want |
| Floor plan | Drive link, if they uploaded one |
| Preferred contact, Message | how to reach them, and what they said |
| Submitted from | which page they enquired from |

Floor plans land in a Drive folder called **Open Homes — Floor Plans**.

---

## If you change the script later

Editing the code isn't enough — you must redeploy:

**Deploy → Manage deployments → pencil icon → Version: New version → Deploy**

The URL stays the same, so you don't need to touch the website.

---

## Troubleshooting

**Nothing arrives in the sheet**
- Check "Who has access" is `Anyone`, not `Anyone with Google account`
- Confirm the URL in `data.js` ends in `/exec`, not `/dev`
- Open the Web app URL directly in a browser — it should return `{"ok":true,...}`

**Form says "not connected yet"**
- `formEndpoint` in `data.js` is still empty, or the change wasn't pushed

**Phone numbers lose their leading zero or plus sign**
- Already handled — the script stores phone as text

---

## A note on spam

The form has a hidden honeypot field that bots fill and humans never see; those submissions are dropped silently. If you ever start getting spam volume, the next step is Cloudflare Turnstile — tell me and I'll wire it in.
