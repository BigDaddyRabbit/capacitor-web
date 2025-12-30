// src/App.jsx
import React, { useEffect, useState } from "react";
import Home from "./Home";
import RequestFunds from "./RequestFunds";
import Settings from "./Settings";
import { useCapacitorStore } from "./store";

export default function App() {
  const store = useCapacitorStore();
  const [screen, setScreen] = useState("home");

  useEffect(() => {
    const interval = setInterval(store.processReleases, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      {screen === "home" && <Home store={store} />}
      {screen === "request" && <RequestFunds store={store} />}
      {screen === "settings" && <Settings store={store} />}

      <nav>
        <button onClick={() => setScreen("home")}>Home</button>
        <button onClick={() => setScreen("request")}>Request</button>
        <button onClick={() => setScreen("settings")}>Settings</button>
      </nav>
    </div>
  );
}
