# Order sheet setup (one time, about 10 minutes)

Every order placed on the site is posted to a Google Apps Script web app, which writes one row to
an **Orders** tab. No customer account, no database, no monthly cost.

The site already points at a deployed endpoint. Use this guide if you are creating a new sheet or
replacing the endpoint.

## 1. Create the sheet and paste the script

1. Go to https://sheets.google.com and create a **new blank spreadsheet**. Name it `Deeniyat Orders`.
2. In the sheet, open **Extensions → Apps Script**.
3. Delete everything in the editor and paste the full contents of `Code.gs` from this folder.
4. Press **Ctrl+S** to save.
5. Pick the function **`setup`** from the toolbar drop-down and press **Run**.
   Google asks for authorisation: *Review permissions → choose your account → Advanced → Go to …
   (unsafe) → Allow*. It says “unsafe” only because you wrote the script yourself.
6. Open the spreadsheet. You should now see an **Orders** tab with a green header row and a
   **Status** drop-down (New, Confirmed, Packed, Shipped, Delivered, Returned, Cancelled).

## 2. Publish it as a web app

1. In Apps Script, click **Deploy → New deployment**.
2. Click the gear icon next to “Select type” and choose **Web app**.
3. Set **Execute as: Me** and **Who has access: Anyone**.
4. Click **Deploy**, then **Copy** the *Web app URL*. It ends in `/exec`.
5. Open that URL in a browser tab. You should see:

   ```json
   {"ok":true,"message":"Deeniyat order endpoint is running."}
   ```

   If you see that, the endpoint is live.

## 3. Point the website at the endpoint

The production endpoint is built into `src/data/site.ts` as a fallback, so the site works without
extra configuration. To replace it, set an environment variable instead of editing code:

| Where | Name | Value |
| --- | --- | --- |
| Vercel → Settings → Environment Variables | `VITE_ORDER_ENDPOINT` | the `/exec` URL |

Tick **Production**, **Preview** and **Development**, save, then **Redeploy** the latest deployment.
Website environment variables are read at build time, so a redeploy is required.

For local development, create `.env.local` in the project root:

```bash
VITE_ORDER_ENDPOINT=https://script.google.com/macros/s/…/exec
```

Then restart `npm run dev`.

## 4. Test it

1. Open the live site and place a small cash-on-delivery test order.
2. Check the **Orders** tab. A new row should appear within a few seconds.
3. Delete the test row.

If no row appears, open the browser console on the site. A failed network request, an authorisation
error, or a script error will be visible there. Also confirm the endpoint URL still ends in `/exec`
and that the deployment is set to **Anyone**.

## Good to know

- Phone numbers, bKash sender numbers and TrxIDs are stored as text, so leading zeros survive.
- Rows are de-duplicated by **Order ID**. Reloading the confirmation page does not create another row.
- The **Status** column starts at `New` and has a drop-down. Change it as you work.
- **Source** records where the order came from (`website`).
- bKash TrxIDs are **not** verified by the website. Check each one in your bKash app before shipping.
- After editing `Code.gs`, redeploy with **Deploy → Manage deployments → ✏️ Edit → Version: New
  version → Deploy**. The URL stays the same.
- The site uses a honeypot field, so simple bots are silently discarded. It is not a substitute for
  checking orders before dispatch.
- If the POST fails, the checkout shows a **Send order on WhatsApp** button with the full order
  pre-filled. Nobody is left stuck.
