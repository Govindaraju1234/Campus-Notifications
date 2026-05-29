import React from "react";
import {
  getTopNotifications,
  calculatePriorityScore,
} from "../utils/priorityUtils";

const PriorityInbox = ({ notifications }) => {
  const topNotifications =
    getTopNotifications(notifications);

  return (
    <div className="priority-container">
      <h2>Priority Inbox (Top 10)</h2>

      {topNotifications.map((notification, index) => (
        <div
          key={notification.id}
          className="notification-card"
        >
          <div>
            <strong>#{index + 1}</strong>
          </div>

          <h3>{notification.message}</h3>

          <p>Type: {notification.type}</p>

          <p>
            Score:
            {" "}
            {calculatePriorityScore(notification).toFixed(
              2
            )}
          </p>

          <small>
            {new Date(
              notification.createdAt
            ).toLocaleString()}
          </small>
        </div>
      ))}
    </div>
  );
};

export default PriorityInbox;