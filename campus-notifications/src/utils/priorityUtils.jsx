const WEIGHTS = {
  PLACEMENT: 100,
  RESULT: 70,
  EVENT: 40,
};

export const calculatePriorityScore = (notification) => {
  const weight = WEIGHTS[notification.type] || 0;

  const ageInMinutes =
    (Date.now() - new Date(notification.createdAt).getTime()) /
    (1000 * 60);

  const recencyScore = Math.max(0, 1000 - ageInMinutes);

  return weight + recencyScore;
};

export const getTopNotifications = (
  notifications,
  limit = 10
) => {
  return notifications
    .filter((n) => !n.read)
    .sort(
      (a, b) =>
        calculatePriorityScore(b) -
        calculatePriorityScore(a)
    )
    .slice(0, limit);
};