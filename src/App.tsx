import { useMemo, useState } from "react";
import { AppLayout } from "./layouts/AppLayout";
import { DoctorPanel } from "./pages/doctor/DoctorPanel";
import { createApi } from "./services/api";
import { Screen, Session } from "./types";

const storageKey = "dpcs-session";

export function App() {
  const [session, setSession] = useState<Session | null>(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : null;
  });
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [toast, setToast] = useState("");

  const api = useMemo(() => createApi(() => session?.token || null), [session?.token]);

  const saveSession = (next: Session) => {
    setSession(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
  };

  const logout = () => {
    setSession(null);
    localStorage.removeItem(storageKey);
    setScreen("dashboard");
  };

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  };

  

  return (<></>
   
  );
}
