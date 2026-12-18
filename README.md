# TreeDrop 🎄🎁

A pure-static, zero-build virtual Christmas tree web app inspired by **abeto.app**. Anyone can customize a virtual Christmas tree, share a link with friends and family to collect wrapped gift messages underneath it, and keep every message sealed until **December 25**.

Built to deploy directly to **GitHub Pages** with a custom domain and **Firebase Cloud Firestore** (modular v10+ SDK via CDN).

---

## Project Files

| File | Purpose |
| --- | --- |
| `index.html` | Single-page markup (Landing, Tree Builder, Tree View, and all Modals) |
| `styles.css` | Clean warm-studio editorial layout, slide-over drawers, and unwrap animations |
| `app.js` | Editable `CONFIG` object, Three.js 3D ceramic tree & clickable 3D gifts, Firestore real-time sync, and Local Demo fallback |
| `firebase-config.js` | Your Firebase Web App credentials (runs in Local Demo Mode until filled in) |
| `firestore.rules` | Production-ready Cloud Firestore Security Rules (also included below for copy-paste) |
| `CNAME` | Custom domain placeholder for GitHub Pages (`treedrop.yourdomain.com`) |
| `README.md` | Setup, security rules, GitHub Pages, DNS, and testing guide |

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
2. In the left sidebar, open **Build → Firestore Database** and click **Create database**.
   - Choose a region close to your audience (e.g., `eur3` or `nam5`).
   - Start in **Production mode** (we will apply TreeDrop's custom rules next).
3. Go to **Project Overview → Project settings** (gear icon) → **Your apps** → click the **`</>` (Web)** icon to register a web app (e.g., `TreeDrop Web`).
4. Copy the `firebaseConfig` object and paste the values into `firebase-config.js`:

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

1. In Firebase Console, open **Build → Firestore Database → Rules**.
2. Replace the default rules with the exact rules from `firestore.rules` below and click **Publish**:

```firestore
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    // Helper Functions
    function hasOnlyAllowedFields(data, fields) {
      return data.keys().hasOnly(fields);
    }

    function hasRequiredFields(data, fields) {
      return data.keys().hasAll(fields);
    }

    function hasExactFields(data, fields) {
      return hasOnlyAllowedFields(data, fields) && hasRequiredFields(data, fields);
    }

    function areImmutableFieldsUnchanged(fields) {
      return !request.resource.data.diff(resource.data).affectedKeys().hasAny(fields);
    }

    function isValidNonBlankString(val, minLen, maxLen) {
      return val is string &&
             val.size() >= minLen &&
             val.size() <= maxLen &&
             val.trim().size() >= 1;
    }

    function isValidHexColor(val) {
      return val is string &&
             val.size() == 7 &&
             val.matches('^#[0-9A-Fa-f]{6}$');
    }

    function isValidSha256Hex(val) {
      return val is string &&
             val.size() == 64 &&
             val.matches('^[0-9a-f]{64}$');
    }

    function isValidTreeCode(code) {
      return code is string &&
             code.size() >= 3 &&
             code.size() <= 24 &&
             code.matches('^[A-Z0-9-]+$');
    }

    function isValidGiftId(giftId) {
      return giftId is string &&
             giftId.size() >= 1 &&
             giftId.size() <= 64 &&
             giftId.matches('^[A-Za-z0-9_-]+$');
    }

    function treePath(treeCode) {
      return /databases/$(database)/documents/trees/$(treeCode);
    }

    function ownerTokenPath(treeCode, tokenHash) {
      return /databases/$(database)/documents/trees/$(treeCode)/ownerTokens/$(tokenHash);
    }

    function lastAuthPath(treeCode) {
      return /databases/$(database)/documents/trees/$(treeCode)/private/lastAuth;
    }

    function giftPath(treeCode, giftId) {
      return /databases/$(database)/documents/trees/$(treeCode)/gifts/$(giftId);
    }

    function giftMessagePath(treeCode, giftId) {
      return /databases/$(database)/documents/trees/$(treeCode)/giftMessages/$(giftId);
    }

    function isMatchingLastAuth(authData, expectedAction, expectedTarget) {
      return authData.action == expectedAction &&
             authData.target == expectedTarget &&
             authData.actionAt == request.time &&
             isValidSha256Hex(authData.tokenHash);
    }

    function isAuthorizedOwnerAction(treeCode, expectedAction, expectedTarget) {
      let authDocPath = lastAuthPath(treeCode);
      return existsAfter(authDocPath) &&
             isMatchingLastAuth(getAfter(authDocPath).data, expectedAction, expectedTarget);
    }

    function isValidTreeCreationAuth(treeCode, authData) {
      return isMatchingLastAuth(authData, 'create_tree', treeCode) &&
             existsAfter(ownerTokenPath(treeCode, authData.tokenHash));
    }

    function hasAtomicOwnerToken(treeCode) {
      let authDocPath = lastAuthPath(treeCode);
      return existsAfter(authDocPath) &&
             isValidTreeCreationAuth(treeCode, getAfter(authDocPath).data);
    }

    // Unlocks at 2026-12-25T00:00:00Z (UTC) OR when the owner toggles ownerUnlocked == true.
    // Tip: For East Africa Time (UTC+3) midnight (2026-12-24 21:00 UTC), you can replace
    // `timestamp.date(2026, 12, 25)` with `timestamp.value(1798146000000)`.
    function isTreeUnlocked(treeCode) {
      return request.time >= timestamp.date(2026, 12, 25) ||
             (exists(treePath(treeCode)) &&
              get(treePath(treeCode)).data.ownerUnlocked == true);
    }

    // Domain Validators
    function isValidTree(data, treeCode) {
      return isValidTreeCode(treeCode) &&
             hasExactFields(data, [
               'publicCode', 'displayName', 'treeStyle', 'lightScheme',
               'ornamentStyle', 'ornamentCount', 'topper', 'ownerUnlocked', 'createdAt'
             ]) &&
             data.publicCode is string &&
             data.publicCode == treeCode &&
             isValidNonBlankString(data.displayName, 1, 40) &&
             data.treeStyle in ['classic-pine', 'frosted-white', 'emerald', 'dark-spruce'] &&
             data.lightScheme in ['warm-gold', 'multicolor', 'icy-blue', 'crimson'] &&
             data.ornamentStyle in ['baubles', 'stars', 'candy', 'minimal'] &&
             data.ornamentCount is int &&
             data.ornamentCount >= 4 &&
             data.ornamentCount <= 24 &&
             data.topper in ['gold-star', 'silver-star', 'red-bow', 'glowing-angel'] &&
             data.ownerUnlocked is bool &&
             data.createdAt is timestamp;
    }

    function isValidOwnerToken(data) {
      return hasExactFields(data, ['createdAt', 'valid']) &&
             data.valid == true &&
             data.createdAt == request.time;
    }

    function isValidOwnerLookup(data) {
      return hasExactFields(data, ['publicCode', 'createdAt']) &&
             isValidTreeCode(data.publicCode) &&
             data.createdAt == request.time;
    }

    function isValidLastAuth(data, treeCode) {
      return hasExactFields(data, ['tokenHash', 'action', 'target', 'actionAt']) &&
             isValidSha256Hex(data.tokenHash) &&
             data.action in ['create_tree', 'toggle_unlock', 'delete_gift'] &&
             data.target is string &&
             data.target.size() >= 1 &&
             data.target.size() <= 64 &&
             (
               (data.action in ['create_tree', 'toggle_unlock'] && data.target == treeCode) ||
               (data.action == 'delete_gift' && isValidGiftId(data.target))
             ) &&
             data.actionAt == request.time;
    }

    function isValidGift(data) {
      return hasExactFields(data, [
               'senderName', 'pattern', 'boxColor', 'ribbonColor', 'createdAt'
             ]) &&
             isValidNonBlankString(data.senderName, 1, 40) &&
             data.pattern in ['solid', 'stripes', 'polka', 'plaid'] &&
             isValidHexColor(data.boxColor) &&
             isValidHexColor(data.ribbonColor) &&
             data.createdAt == request.time;
    }

    function isValidGiftMessage(data) {
      return hasExactFields(data, ['message', 'createdAt']) &&
             isValidNonBlankString(data.message, 1, 280) &&
             data.createdAt == request.time;
    }

    // Collection Rules
    match /trees/{treeCode} {
      allow get: if isValidTreeCode(treeCode);
      allow list: if false;

      allow create: if isValidTree(request.resource.data, treeCode) &&
                       request.resource.data.ownerUnlocked == false &&
                       request.resource.data.createdAt == request.time &&
                       hasAtomicOwnerToken(treeCode);

      allow update: if isValidTree(request.resource.data, treeCode) &&
                       request.resource.data.diff(resource.data).affectedKeys().hasOnly(['ownerUnlocked']) &&
                       areImmutableFieldsUnchanged([
                         'publicCode', 'displayName', 'treeStyle', 'lightScheme',
                         'ornamentStyle', 'ornamentCount', 'topper', 'createdAt'
                       ]) &&
                       isAuthorizedOwnerAction(treeCode, 'toggle_unlock', treeCode);

      allow delete: if false;

      match /ownerTokens/{tokenHash} {
        allow get: if isValidTreeCode(treeCode) && isValidSha256Hex(tokenHash);
        allow list: if false;

        allow create: if isValidTreeCode(treeCode) &&
                         isValidSha256Hex(tokenHash) &&
                         isValidOwnerToken(request.resource.data) &&
                         !exists(treePath(treeCode)) &&
                         existsAfter(treePath(treeCode)) &&
                         isAuthorizedOwnerAction(treeCode, 'create_tree', treeCode) &&
                         getAfter(lastAuthPath(treeCode)).data.tokenHash == tokenHash;

        allow update, delete: if false;
      }

      match /private/lastAuth {
        allow read: if false;

        allow create: if isValidTreeCode(treeCode) &&
                         isValidLastAuth(request.resource.data, treeCode) &&
                         (
                           (request.resource.data.action == 'create_tree' &&
                            !exists(treePath(treeCode)) &&
                            existsAfter(treePath(treeCode)) &&
                            existsAfter(ownerTokenPath(treeCode, request.resource.data.tokenHash)))
                           ||
                           (request.resource.data.action in ['toggle_unlock', 'delete_gift'] &&
                            exists(treePath(treeCode)) &&
                            exists(ownerTokenPath(treeCode, request.resource.data.tokenHash)))
                         );

        allow update: if isValidTreeCode(treeCode) &&
                         isValidLastAuth(request.resource.data, treeCode) &&
                         request.resource.data.action in ['toggle_unlock', 'delete_gift'] &&
                         exists(treePath(treeCode)) &&
                         exists(ownerTokenPath(treeCode, request.resource.data.tokenHash));

        allow delete: if false;
      }

      match /gifts/{giftId} {
        allow read: if isValidTreeCode(treeCode) && exists(treePath(treeCode));

        allow create: if isValidTreeCode(treeCode) &&
                         isValidGiftId(giftId) &&
                         isValidGift(request.resource.data) &&
                         exists(treePath(treeCode)) &&
                         !exists(giftMessagePath(treeCode, giftId)) &&
                         existsAfter(giftMessagePath(treeCode, giftId));

        allow update: if false;

        allow delete: if isValidTreeCode(treeCode) &&
                         isValidGiftId(giftId) &&
                         isAuthorizedOwnerAction(treeCode, 'delete_gift', giftId) &&
                         !existsAfter(giftMessagePath(treeCode, giftId));
      }

      match /giftMessages/{giftId} {
        allow read: if isValidTreeCode(treeCode) && isTreeUnlocked(treeCode);

        allow create: if isValidTreeCode(treeCode) &&
                         isValidGiftId(giftId) &&
                         isValidGiftMessage(request.resource.data) &&
                         exists(treePath(treeCode)) &&
                         !exists(giftPath(treeCode, giftId)) &&
                         existsAfter(giftPath(treeCode, giftId));

        allow update: if false;

        allow delete: if isValidTreeCode(treeCode) &&
                         isValidGiftId(giftId) &&
                         isAuthorizedOwnerAction(treeCode, 'delete_gift', giftId) &&
                         !existsAfter(giftPath(treeCode, giftId));
      }
    }

    match /ownerLookup/{globalHash} {
      allow get: if isValidSha256Hex(globalHash);
      allow list: if false;

      allow create: if isValidSha256Hex(globalHash) &&
                       isValidOwnerLookup(request.resource.data) &&
                       !exists(treePath(request.resource.data.publicCode)) &&
                       existsAfter(treePath(request.resource.data.publicCode));

      allow update, delete: if false;
    }

    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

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
