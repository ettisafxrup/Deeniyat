# Order sheet setup (about 10 minutes, one time)

Until this is done, the website cannot save orders. Customers who press "Confirm order" will see a WhatsApp button
instead, so nobody is ever stuck — but you want orders landing in a sheet automatically.

## 1. Create the sheet and paste the script

1. Go to https://sheets.google.com and create a **new blank spreadsheet**. Name it `Deeniyat Orders`.
2. In the sheet, click **Extensions → Apps Script**.
3. Delete everything in the editor, then paste the full contents of `Code.gs` (this folder). Press **Ctrl+S** to save.
4. In the toolbar, pick the function **`setup`** from the drop-down and press **Run**.
   Google asks you to authorize: click *Review permissions*, choose your account, then
   *Advanced → Go to … (unsafe) → Allow*. (It says "unsafe" only because you wrote the script yourself.)
5. Go back to the spreadsheet. You should now see an **Orders** tab with a green header row.

## 2. Publish it as a web app

1. In Apps Script, click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set **Execute as: Me** and **Who has access: Anyone**.
4. Click **Deploy**, then **Copy** the *Web app URL*. It ends in `/exec`.
5. Paste that URL into a new browser tab. You should see `{"ok":true,"message":"Deeniyat order endpoint is running."}`.
   If you do, it is working.

## 3. Give the URL to your website (Vercel)

1. Open https://vercel.com, go to your **deeniyat** project → **Settings → Environment Variables**.
2. Add a variable:
   - **Name:** `VITE_GOOGLE_SHEET_URL`
   - **Value:** the `/exec` URL you copied
   - Tick **Production**, **Preview** and **Development**.
3. Click **Save**.
4. Go to **Deployments**, open the latest one, click the **⋯** menu → **Redeploy**.
   (Website settings are only read when the site is built, so this redeploy is required.)

## 4. Test it

1. Open your live site and place a small test order (choose Cash on Delivery).
2. Open the `Orders` tab. A new row should appear within a few seconds.
3. Delete the test row.

## Good to know

- If you ever edit `Code.gs`, redeploy with **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**.
  The URL stays the same.
- For testing on your own computer, create a file called `.env.local` in the project folder containing one line:
  `VITE_GOOGLE_SHEET_URL=https://script.google.com/macros/s/…/exec` — then restart `npm run dev`.
- Phone numbers and bKash TrxIDs are stored as text, so a leading zero is never lost.
- The **Status** column starts as `New`. Change it yourself as you work (Confirmed, Shipped, Delivered…).
- For bKash orders, check the **bKash TrxID** against your bKash app before shipping — the website cannot verify
  payments by itself.
