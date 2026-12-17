/* Data layer. Uses Firebase when config.js has keys, otherwise DEMO mode (localStorage). */
const Store = (() => {
  const cfg = window.FIREBASE_CONFIG;
  const live = !!(cfg && cfg.apiKey && window.firebase);
  let db = null, auth = null;
  if (live) {
    firebase.initializeApp(cfg);
    db = firebase.firestore();
    auth = firebase.auth();
  }

  const LS = "trip_regs_demo";
  const LS_ADMIN = "trip_admin_demo";
  const readLocal = () => { try { return JSON.parse(localStorage.getItem(LS) || "[]"); } catch (e) { return []; } };
  const idOf = (code) => String(code).trim().toUpperCase().replace(/[\/\s.#\[\]$]/g, "_");

  return {
    live,

    async register(d) {
      const id = idOf(d.empcode);
      if (!live) {
        const all = readLocal();
        if (all.some((r) => r.id === id)) throw { code: "duplicate" };
        all.push({ ...d, id, createdAt: Date.now() });
        localStorage.setItem(LS, JSON.stringify(all));
        return;
      }
      try {
        // Document ID = employee code, so a second registration is an "update",
        // which the security rules deny. That is how duplicates are blocked.
        await db.collection("registrations").doc(id).set({
          ...d,
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      } catch (e) {
        if (e.code === "permission-denied") throw { code: "duplicate" };
        throw e;
      }
    },

    /* ---------- Admin ---------- */
    async login(email, password) {
      if (!live) {
        if (password !== window.DEMO_ADMIN_PASSWORD) throw new Error("Wrong password");
        sessionStorage.setItem(LS_ADMIN, "1");
        return;
      }
      await auth.signInWithEmailAndPassword(email, password);
    },

    async logout() {
      if (!live) { sessionStorage.removeItem(LS_ADMIN); return; }
      await auth.signOut();
    },

    onAuth(cb) {
      if (!live) { cb(sessionStorage.getItem(LS_ADMIN) === "1"); return; }
      auth.onAuthStateChanged((u) => cb(!!u));
    },

    subscribe(cb, onError) {
      if (!live) {
        const push = () => cb(readLocal().sort((a, b) => b.createdAt - a.createdAt));
        push();
        window.addEventListener("storage", push);
        return () => window.removeEventListener("storage", push);
      }
      return db.collection("registrations").orderBy("createdAt", "desc").onSnapshot(
        (snap) => cb(snap.docs.map((d) => {
          const x = d.data();
          const t = x.createdAt && x.createdAt.toDate ? x.createdAt.toDate().getTime() : Date.now();
          return { ...x, id: d.id, createdAt: t };
        })),
        (err) => onError && onError(err)
      );
    },

    async remove(id) {
      if (!live) {
        localStorage.setItem(LS, JSON.stringify(readLocal().filter((r) => r.id !== id)));
        window.dispatchEvent(new Event("storage"));
        return;
      }
      await db.collection("registrations").doc(id).delete();
    }
  };
})();
