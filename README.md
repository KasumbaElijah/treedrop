# TreeDrop 🎄🎁

A pure-static, zero-build virtual Christmas tree web app inspired by **abeto.app**. Anyone can customize a virtual Christmas tree, share a link with friends and family to collect wrapped gift messages underneath it, and keep every message sealed until **December 25**.

Built to deploy directly to **GitHub Pages** with a custom domain and **Firebase Cloud Firestore** (modular v10+ SDK via CDN).

---

## Project Files

| File | Purpose |
| --- | --- |
| `index.html` | Single-page markup (Landing, Tree Builder, Tree View, Auth & Support Modals) |
| `styles.css` | Clean warm-studio editorial layout, slide-over drawers, and unwrap animations |
| `app.js` | Editable `CONFIG` object, Three.js 3D ceramic tree & clickable 3D gifts, Firebase Auth (Email/Password + Forgot Password), Firestore real-time sync, and Local Demo fallback |
| `firebase-config.js` | Your Firebase Web App credentials (runs in Local Demo Mode until filled in) |
| `firestore.rules` | Production-ready Cloud Firestore Security Rules (dual Firebase Auth + legacy tree compatibility) |
| `firebase.json` | Firebase CLI deployment config for Firestore rules and Email/Password Authentication |
| `og-image.jpg` | Open Graph / social share preview image (`1200×630`) |
| `README.md` | Setup, security rules, GitHub Pages, and testing guide |

---

## Quick Personalization (`CONFIG` in `app.js`)

Open `app.js` and edit the `CONFIG` block at the very top of the file:

```js
export const CONFIG = {
  appName: "TreeDrop",
  accountHolderName: "Kasumba Elijah",
  sendwaveUrl: "https://try.sendwave.com/kjap/e7fd8vd4",
  sendwaveEmail: "kasumbaelijah8402@gmail.com",
  mobileMoney: {
    mtn: { label: "MTN MoMo", number: "+256 772 284 796", ussd: "*165#" },
    airtel: { label: "Airtel Money", number: "+256 703 745 894", ussd: "*185#" },
  },
  unlockDate: "2026-12-25T00:00:00",
  maxDisplayNameLength: 40,
  maxSenderNameLength: 40,
  maxMessageLength: 280,
};
```

> **Tip:** The Support modal provides a built-in **MTN MoMo / Airtel Money** switcher with copy & USSD dial shortcuts, plus your **Sendwave** link for supporters abroad.

---

## 1. Create a Free Firebase Project & Firestore Database

1. Go to [console.firebase.google.com](https://console.firebase.google.com/) and click **Add project** (e.g., `treedrop`). Google Analytics is optional.
2. In the left sidebar, open **Build → Authentication** → **Get started** → **Sign-in method**, enable **Email/Password**, and add your GitHub Pages / custom domain under **Settings → Authorized domains**.
3. Open **Build → Firestore Database** and click **Create database**.
   - Choose a region close to your audience (e.g., `eur3` or `nam5`).
   - Start in **Production mode** (we will apply TreeDrop's custom rules next).
4. Go to **Project Overview → Project settings** (gear icon) → **Your apps** → click the **`</>` (Web)** icon to register a web app (e.g., `TreeDrop Web`).
5. Copy the `firebaseConfig` object and paste the values into `firebase-config.js`:

```js
export const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.firebasestorage.app",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};
```

Once real values replace the `YOUR_...` placeholders, TreeDrop automatically switches from Local Demo Mode to live Cloud Firestore with real-time gift updates.

---

## 2. Apply the Firestore Security Rules

TreeDrop separates public wrapped-gift metadata (`trees/{treeCode}/gifts/{giftId}`) from sealed gift messages (`trees/{treeCode}/giftMessages/{giftId}`). That allows everyone to see wrapped boxes stacked under the tree immediately while **blocking all reads of message text on the server before December 25** (unless the tree owner enables Early Unlock).

1. In Firebase Console, open **Build → Firestore Database → Rules**, paste the full contents of [`firestore.rules`](./firestore.rules), and click **Publish** — or deploy directly via the Firebase CLI:

```bash
firebase deploy --only firestore:rules
```

*(TreeDrop's `firestore.rules` supports both new **Firebase Auth (Email/Password)** trees—allowing owners to privately preview gifts before Dec 25 and sign in from any device via `users/{uid}/trees`—and existing **legacy Owner Code** trees seamlessly.)*

> **Security Notes:**
> - All user-submitted text is sanitized and rendered via `textContent` (no `innerHTML` injection).
> - In Firebase Console, you can also enable **Firebase App Check** (reCAPTCHA v3) if your site sees high viral traffic and you want extra anti-spam protection.

---

## 3. Deploy to GitHub Pages & Connect Your Custom Domain

1. Edit the `CNAME` file and replace `treedrop.yourdomain.com` with your actual domain (e.g., `treedrop.elijah.ug` or `treedrop.com`).
2. Initialize a Git repository inside the `treedrop` folder and push to GitHub:

   ```bash
   cd treedrop
   git init
   git add .
   git commit -m "Initial commit: TreeDrop virtual Christmas tree app"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/treedrop.git
   git push -u origin main
   ```

3. On GitHub, open your repository → **Settings → Pages**:
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
   - Under **Custom domain**, confirm your domain from `CNAME` is listed and check **Enforce HTTPS** once DNS propagates.
4. Configure your DNS records at your domain registrar:
   - **Option A — Subdomain** (e.g., `treedrop.yourdomain.com`):
     - Add a **`CNAME`** record:
       - Host/Name: `treedrop`
       - Value/Target: `<YOUR_USERNAME>.github.io`
   - **Option B — Apex / Root domain** (e.g., `yourdomain.com`):
     - Add four **`A`** records pointing `@` to GitHub Pages IPs:
       - `185.199.108.153`
       - `185.199.109.153`
       - `185.199.110.153`
       - `185.199.111.153`
     - Optional: add a `CNAME` record for `www` pointing to `<YOUR_USERNAME>.github.io`.

---

## 4. Test Locally & Verify the December 25 Unlock Toggle

Because TreeDrop uses native ES modules (`<script type="module">`), serve the folder over HTTP instead of opening `index.html` directly via `file://`:

```bash
cd treedrop
python3 -m http.server 8080
```

Then open **http://localhost:8080** in your browser.

### Testing Before Configuring Firebase (Local Demo Mode)
- Until you replace the placeholders in `firebase-config.js`, TreeDrop automatically runs in **Local Demo Mode** using `localStorage`.
- Click **View sample tree** in the top notice (or visit `http://localhost:8080/?tree=DEMO-2026`) to inspect a pre-seeded tree with 4 wrapped gifts.
  - Sample Public Code: **`DEMO-2026`**
  - Sample Owner Code: **`DEMO2026`**

### Verifying the December 25 Unwrap Animation Before Christmas Day
You have **two ways** to test unlocking and unwrapping gifts before December 25:

1. **URL Preview Parameter (`?preview=unlock`)**:
   - Append `&preview=unlock` to any tree URL, e.g.:
     ```
     http://localhost:8080/?tree=DEMO-2026&preview=unlock
     ```
   - Click any gift under the tree to trigger the lid-pop + confetti + letter unwrap animation.
   - *(On a live Firestore database before Dec 25, Firestore Security Rules will still protect real secret messages unless Owner Early Unlock is also turned on—the modal will confirm your server lock is working!)*

2. **Owner Early Unlock Toggle**:
   - Click **I'm the owner** on a tree and enter its private **Owner Code** (e.g., `DEMO2026` on the demo tree, or the code shown when you created your tree).
   - Flip **Owner early unlock / preview** ON to unwrap and read every message immediately (works in both Demo Mode and live Firestore).
   - Flip **Manage / remove gifts** ON to test owner gift moderation/deletion.
   - Flip **Owner early unlock / preview** back OFF to re-lock all gifts until December 25.
