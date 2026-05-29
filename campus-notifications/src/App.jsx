import React, { useState } from "react";
import PriorityInbox from "./components/PriorityInbox.jsx";
import { notifications as initialData } from "./data/notifications.jsx";
import "./App.css";

function App() {
  const [notifications, setNotifications] =
    useState(initialData);

  const addNotification = () => {
    const types = ["PLACEMENT", "RESULT", "EVENT"];

    const newNotification = {
      id: Date.now(),
      type:
        types[Math.floor(Math.random() * types.length)],
      message: "New Notification " + Date.now(),
      createdAt: new Date(),
      read: false,
    };

    setNotifications((prev) => [
      ...prev,
      newNotification,
    ]);
  };

  return (
    <div className="App">
      <h1>Campus Notification System</h1>

      <button onClick={addNotification}>
        Add New Notification
      </button>

      <PriorityInbox
        notifications={notifications}
      />
    </div>
  );
}

export default App;