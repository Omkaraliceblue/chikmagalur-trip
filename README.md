# Chikmagalur Trip Registration

Files:

| File | What it does |
|---|---|
| `index.html` | Registration page for employees |
| `admin.html` | Organiser dashboard (counts, table, search, filters, CSV download, delete) |
| `config.js` | **Edit this.** Trip name, date, time, place, Firebase keys |
| `firestore.rules` | Database security rules (copy into Firebase) |
| `store.js`, `style.css` | App logic and design. No edits needed |

No Google Sheet is needed. Data is stored in Firebase Firestore (free plan is enough for an office trip).

## Test first (no setup)

Open `index.html` in a browser. With `FIREBASE_CONFIG = null` it runs in **demo mode**:
data is saved only in your own browser, and the admin password is `admin123`. This is only for testing.

## Step 1: Create the Firebase database (10 minutes, once)

1. Go to https://console.firebase.google.com and click **Add project**. Name it `chikmagalur-trip`. Turn off Google Analytics.
2. **Build > Firestore Database > Create database**. Choose **Production mode** and region **asia-south1 (Mumbai)**.
3. Open the **Rules** tab. Paste the full content of `firestore.rules`. **Change `admin@yourcompany.com` to your own admin email**, then click **Publish**.
4. **Build > Authentication > Get started > Sign-in method > Email/Password > Enable > Save**.
5. In the **Users** tab, click **Add user**. Enter the same admin email you put in the rules, and a strong password. This is your dashboard login.
6. **Project settings (gear icon) > Your apps > Web app (`</>`)**. Register an app. Copy the `firebaseConfig` values.
7. Open `config.js` and replace `window.FIREBASE_CONFIG = null;` with:

```js
window.FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

Also set the correct trip `time` in `config.js`.

## Step 2: Upload to GitHub and host

1. Create a new GitHub repository, for example `chikmagalur-trip`.
2. Upload all files from this folder (drag and drop in the browser works). `index.html` must be in the root.
3. **Settings > Pages > Source: Deploy from a branch > main / (root) > Save**.
4. After about a minute:
   - Registration link (share with the office): `https://<username>.github.io/chikmagalur-trip/`
   - Dashboard: `https://<username>.github.io/chikmagalur-trip/admin.html`

## Using the dashboard

Log in with the admin email and password from Step 1. You can see live totals (veg, non-veg, gender), the department-wise count, search and filter, delete a wrong entry, and **Download CSV** (opens in Excel). The CSV respects the filters you have applied.

## Notes

- Duplicate employee codes are blocked.
- Only the admin email in `firestore.rules` can read or delete data. The Firebase keys in `config.js` are not secret; the rules are what protect the data.
- To change someone's details, delete their entry from the dashboard, then ask them to register again.
