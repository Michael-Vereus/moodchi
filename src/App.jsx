import { useEffect, useRef, useState } from "react";
import { AppModals } from "./components/AppModals";
import { Header } from "./components/Header";
import { QuizCelebration } from "./components/QuizCelebration";
import { Toast } from "./components/Toast";
import { REMINDER_HOURS } from "./constants";
import { msUntilNextMidnight } from "./lib/time";
import { n, today } from "./lib/utils";
import { AuthPage } from "./pages/AuthPage";
import { BadgesPage } from "./pages/BadgesPage";
import { FriendsPage } from "./pages/FriendsPage";
import { HomePage } from "./pages/HomePage";
import { LandingPage } from "./pages/LandingPage";
import { MoodPage } from "./pages/MoodPage";
import { PetSetupPage } from "./pages/PetSetupPage";
import { QuizPage } from "./pages/QuizPage";
import { ShopPage } from "./pages/ShopPage";
import { TodoPage } from "./pages/TodoPage";

export function App() {
  const [token, setToken] = useState(() => localStorage.token || "");
  const [u, setU] = useState(null);
  const [page, setPage] = useState(() => (token ? "Beranda" : "Landing"));
  const [modal, setModal] = useState("");
  const [msg, setMsg] = useState("");
  const [msgBad, setMsgBad] = useState(false);
  const [remind, setRemind] = useState(() => !!localStorage.remind);
  const [fx, setFx] = useState(null);
  const [freshBadges, setFreshBadges] = useState([]);
  const [badgeGlow, setBadgeGlow] = useState(false);
  const fxTimer = useRef(),
    badgeTimer = useRef(),
    freshTimer = useRef(),
    fxSeq = useRef(0);
  const showMsg = (text, bad = false) => {
    setMsg(text);
    setMsgBad(bad);
  };
  const go = (nextPage) => {
    setPage(nextPage);
    showMsg("");
    scrollTo(0, 0);
  };
  const logout = () => {
    if (confirm("Keluar dari akun?")) {
      delete localStorage.token;
      setToken("");
      setU(null);
      setModal("");
      go("Landing");
    }
  };
  const flash = (type, id, value) => {
    const seq = ++fxSeq.current;
    clearTimeout(fxTimer.current);
    setFx(null);
    requestAnimationFrame(() => {
      if (seq !== fxSeq.current) return;
      setFx({ type, id, value, ts: Date.now() });
      fxTimer.current = setTimeout(() => setFx(null), 1200);
    });
  };
  const viewKey = !token
    ? page
    : !u
      ? "loading"
      : !u.kind || page === "PetBaru"
        ? "PetBaru"
        : u.needMood
          ? "mood"
          : page;
  async function api(action, body = {}, fxOn = true, onError = showMsg) {
    const r = await fetch("/api/" + action, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: token },
        body: JSON.stringify({ ...body, d: today() }),
      }),
      j = await r.json();
    if (r.status === 401) {
      delete localStorage.token;
      setToken("");
      setU(null);
      go("Masuk");
      return;
    }
    if (j.error) {
      onError(j.error);
      return;
    }
    if (j.token) {
      localStorage.token = j.token;
      setToken(j.token);
      go("Beranda");
    } else showMsg("");
    if (fxOn && u) {
      const got = j.user.badges.filter((b) => u.total < b && j.user.total >= b);
      if (got.length) {
        showMsg(`Badge baru terbuka di ${n(got.at(-1))} poin!`);
        setFreshBadges((prev) => [...new Set([...prev, ...got])]);
        setBadgeGlow(true);
        clearTimeout(badgeTimer.current);
        badgeTimer.current = setTimeout(() => setBadgeGlow(false), 1200);
      }
    }
    setU(j.user);
    return j;
  }
  useEffect(() => {
    if (!token) return;
    api("state", {}, false);
    const t = setInterval(() => api("state", {}, false), 60000);
    return () => clearInterval(t);
  }, [token]);
  useEffect(() => {
    if (!token) return;
    let timer;
    const schedule = () => {
      timer = setTimeout(() => {
        api("state", {}, false);
        schedule();
      }, msUntilNextMidnight() + 1000);
    };
    schedule();
    return () => clearTimeout(timer);
  }, [token]);
  useEffect(() => {
    if (!remind) return;
    const t = setInterval(() => {
      const d = new Date();
      if (
        REMINDER_HOURS.includes(d.getHours()) &&
        !d.getMinutes() &&
        window.Notification?.permission === "granted"
      )
        new Notification("moodchi", {
          body: "Petmu kangen. Kalau sempat, mampir sebentar ya.",
        });
    }, 60000);
    return () => clearInterval(t);
  }, [remind]);
  useEffect(() => {
    if (page !== "Badge" || !freshBadges.length) return;
    clearTimeout(freshTimer.current);
    freshTimer.current = setTimeout(() => setFreshBadges([]), 1800);
    return () => clearTimeout(freshTimer.current);
  }, [page, freshBadges]);
  useEffect(
    () => () => {
      clearTimeout(fxTimer.current);
      clearTimeout(badgeTimer.current);
      clearTimeout(freshTimer.current);
    },
    [],
  );
  let body;
  const auth = page === "Masuk" || page === "Daftar";
  if (page === "Landing" && !token)
    body = (
      <LandingPage onStart={() => go("Daftar")} onLogin={() => go("Masuk")} />
    );
  else if (auth)
    body = (
      <AuthPage
        key={page}
        mode={page}
        api={api}
        onNavigate={go}
        notify={showMsg}
      />
    );
  else if (!u) body = <p className="p-10">Memuat…</p>;
  else if (!u.kind || page === "PetBaru")
    body = (
      <PetSetupPage
        u={u}
        api={api}
        onSaved={(first) => {
          go("Beranda");
          if (first) setModal("intro");
        }}
      />
    );
  else if (u.needMood) body = <MoodPage api={api} />;
  else {
    const pages = {
      Beranda: <HomePage u={u} api={api} notify={showMsg} onNavigate={go} />,
      "To-do": <TodoPage u={u} api={api} flash={flash} fx={fx} />,
      Quiz: <QuizPage u={u} api={api} flash={flash} />,
      Teman: <FriendsPage u={u} api={api} flash={flash} fx={fx} />,
      Badge: (
        <BadgesPage
          u={u}
          freshBadges={freshBadges}
          onOpenLog={() => setModal("log")}
        />
      ),
      Toko: <ShopPage u={u} api={api} flash={flash} fx={fx} />,
    };
    body = (
      <main className="max-w-7xl mx-auto p-5 md:px-15 md:py-9">
        {pages[page] || pages.Beranda}
      </main>
    );
  }
  const inApp = !!token && !!u?.kind;
  const navLocked = !!u?.needMood;
  return (
    <>
      <Header
        inApp={inApp}
        u={u}
        page={page}
        navLocked={navLocked}
        onNavigate={go}
        onOpenModal={setModal}
      />
      {msg && (
        <Toast
          msg={msg}
          bad={msgBad}
          glow={badgeGlow}
          onClose={() => showMsg("")}
        />
      )}
      <QuizCelebration u={u} fx={fx} />
      <div key={viewKey} className="page-enter">
        {body}
      </div>
      <AppModals
        modal={modal}
        u={u}
        api={api}
        onClose={() => setModal("")}
        logout={logout}
        notify={showMsg}
        onOpenFriends={() => {
          go("Teman");
          setModal("");
        }}
        remind={remind}
        setRemind={setRemind}
      />
    </>
  );
}
