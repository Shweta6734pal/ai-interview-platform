import { useEffect, useState } from "react";

const InterviewTimer = ({ initialSeconds = 1800, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const isWarning = timeLeft <= 300; // last 5 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeUp?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        display: "inline-block",
        padding: "8px 20px",
        borderRadius: "999px",
        background: isWarning ? "#fee2e2" : "#eef2ff",
        color: isWarning ? "#dc2626" : "#4f46e5",
        fontWeight: "700",
        fontSize: "18px",
        border: `2px solid ${isWarning ? "#fca5a5" : "#c7d2fe"}`,
      }}
    >
      ⏱ {formatTime(timeLeft)}
    </div>
  );
};

export default InterviewTimer;
