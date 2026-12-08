// Connects The Wall to Firebase Firestore. If firebase-config.js isn't filled in,
// or anything fails, the page keeps working and wall posts save on each device.
import { firebaseConfig } from './firebase-config.js';

const fire = (name, detail) => window.dispatchEvent(new CustomEvent(name, { detail }));
const V = '10.12.2';
const base = `https://www.gstatic.com/firebasejs/${V}/`;

if (!firebaseConfig || !firebaseConfig.apiKey || firebaseConfig.apiKey.startsWith('PASTE')) {
  fire('wall:offline');
} else {
  try {
    const [{ initializeApp }, { getAuth, signInAnonymously }, fs] = await Promise.all([
      import(base + 'firebase-app.js'),
      import(base + 'firebase-auth.js'),
      import(base + 'firebase-firestore.js'),
    ]);
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = fs.getFirestore(app);
    await signInAnonymously(auth);
    const uid = auth.currentUser.uid;
    const wall = fs.collection(db, 'wall');

    fire('wall:ready', {
      uid,
      subscribe: (ok, bad) =>
        fs.onSnapshot(
          fs.query(wall, fs.orderBy('t', 'desc'), fs.limit(300)),
          (snap) => ok(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
          bad
        ),
      add: async (post) => (await fs.addDoc(wall, { ...post, uid })).id,
      remove: (id) => fs.deleteDoc(fs.doc(db, 'wall', id)),
    });
  } catch (err) {
    console.warn('Wall offline:', err);
    fire('wall:offline');
  }
}
