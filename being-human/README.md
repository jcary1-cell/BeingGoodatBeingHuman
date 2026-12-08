# Being Good at Being Human

A risograph-style field zine for the faculty workshop *Being Good at Being Human: Shifting Human Capital for Faculty in the Age of AI*. Faculty work through it on their own phones alongside the paper handouts.

Everything people type saves in their own browser. The only thing that leaves a device is a post to **The Wall**, which is shared live through Firebase Firestore.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole site |
| `wall-firebase.js` | Connects The Wall to Firestore |
| `firebase-config.js` | Your Firebase project's web config (fill this in) |
| `firestore.rules` | Database rules to paste into Firebase |

## 1. Set up Firebase (about 10 minutes, free)

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and **Create a project**. Google Analytics isn't needed.
2. **Build > Authentication > Get started > Sign-in method**, then turn on **Anonymous**. This lets each phone post without a login.
3. **Build > Firestore Database > Create database**. Pick a US location and start in **production mode**.
4. In Firestore, open the **Rules** tab, replace everything with the contents of `firestore.rules`, and click **Publish**.
5. **Project settings** (gear icon) **> Your apps > Web (</>)**. Register an app (no hosting needed) and copy the `firebaseConfig` values into `firebase-config.js`.
6. Back in **Authentication > Settings > Authorized domains**, add your GitHub Pages domain, for example `yourname.github.io`.

Without step 5, the site still works. The Wall just says it's offline and keeps posts on each device.

## 2. Publish on GitHub Pages

1. Create a new public repository on GitHub, for example `being-human`.
2. Push this folder to it.
3. **Settings > Pages**: set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. After a minute the site is live at `https://yourname.github.io/being-human/`.

## Moderating The Wall

Posts go up instantly with the person's first name and discipline. To remove one, open **Firestore Database > Data > wall** in the Firebase console and delete that document. To clear the wall after the workshop, delete the whole `wall` collection.

## Testing locally

Modules don't load from a `file://` address, so serve the folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Add `localhost` to Firebase's authorized domains if you want the live wall to work locally (it's there by default).
