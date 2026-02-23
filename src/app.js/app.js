import React, { useEffect, useState } from "react";
import "./App.css";

import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue, set } from "firebase/database";

/* 🔥 YOUR UPDATED FIREBASE CONFIG (esp8266-3e1fe) */
const firebaseConfig = {
  apiKey: "AIzaSyB2EG6XrbsY6QkNCiqmSXHhYCVzSPsfngE",
  authDomain: "esp8266-3e1fe.firebaseapp.com",
  databaseURL: "https://esp8266-3e1fe-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "esp8266-3e1fe",
  storageBucket: "esp8266-3e1fe.firebasestorage.app",
  messagingSenderId: "151997446409",
  appId: "1:151997446409:web:a3530fa3bc818e822e7bd8",
  measurementId: "G-0CDDQQXWYK"
};

/* ✅ INIT FIREBASE (ONLY ONCE) */
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export default function App() {
  const [led, setLed] = useState(false);

  /* 🔄 READ FROM FIREBASE */
  useEffect(() => {
    const ledRef = ref(db, "LED");

    onValue(ledRef, (snapshot) => {
      const value = snapshot.val();
      setLed(value === 1);
    });
  }, []);

  /* 🎛 TOGGLE LED */
  const toggleLed = () => {
    set(ref(db, "LED"), led ? 0 : 1);
  };

  return (
    <div className="container">
      <h1 className="title">Smart LED Dashboard</h1>

      <div className="grid">

        <div className="card">
          <h2>LED Control</h2>

          <label className="switch">
            <input
              type="checkbox"
              checked={led}
              onChange={toggleLed}
            />
            <span className="slider"></span>
          </label>

          <p className={led ? "on" : "off"}>
            {led ? "LED ON" : "LED OFF"}
          </p>
        </div>

        <div className="card">
          <h2>Statistics</h2>
          <div className="stats">
            <div>
              <h3>Power</h3>
              <p>{led ? "20W" : "0W"}</p>
            </div>
            <div>
              <h3>Status</h3>
              <p>{led ? "Active" : "Idle"}</p>
            </div>
            <div>
              <h3>Cloud</h3>
              <p>Connected</p>
            </div>
          </div>
        </div>

        <div className="card logs">
          <h2>Activity Logs</h2>
          <ul>
            <li>System Online</li>
            <li>Firebase Connected</li>
            <li>{led ? "LED Turned ON" : "LED Turned OFF"}</li>
          </ul>
        </div>

        <div className="card">
          <h2>Device Info</h2>
          <p>Board: ESP8266</p>
          <p>Database: Realtime</p>
          <p>Location: Cloud</p>
          <p>Status: Online</p>
        </div>

      </div>
    </div>
  );
}