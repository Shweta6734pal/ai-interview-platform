const getTopicColor = (topic) => {
  switch (topic?.toLowerCase()) {
    case "dsa":
      return {
        bg: "linear-gradient(135deg, #dbeafe, #bfdbfe)",
        text: "#1d4ed8",
      };
    case "oops":
      return {
        bg: "linear-gradient(135deg, #dcfce7, #bbf7d0)",
        text: "#15803d",
      };
    case "dbms":
      return {
        bg: "linear-gradient(135deg, #fef3c7, #fde68a)",
        text: "#b45309",
      };
    case "os":
      return {
        bg: "linear-gradient(135deg, #fee2e2, #fecaca)",
        text: "#b91c1c",
      };
    case "cn":
      return {
        bg: "linear-gradient(135deg, #cffafe, #a5f3fc)",
        text: "#0f766e",
      };
    case "system design":
      return {
        bg: "linear-gradient(135deg, #ede9fe, #ddd6fe)",
        text: "#6d28d9",
      };
    default:
      return {
        bg: "linear-gradient(135deg, #e2e8f0, #cbd5e1)",
        text: "#475569",
      };
  }
};

const getDifficultyColor = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case "easy":
      return {
        bg: "linear-gradient(135deg, #dcfce7, #bbf7d0)",
        text: "#15803d",
      };
    case "medium":
      return {
        bg: "linear-gradient(135deg, #fef3c7, #fde68a)",
        text: "#b45309",
      };
    case "hard":
      return {
        bg: "linear-gradient(135deg, #fee2e2, #fecaca)",
        text: "#b91c1c",
      };
    default:
      return {
        bg: "linear-gradient(135deg, #e2e8f0, #cbd5e1)",
        text: "#475569",
      };
  }
};

const styles = {
  card: {
    borderRadius: "26px",
    background: "linear-gradient(180deg, #ffffff, #f8fbff)",
    padding: "10px 4px 4px",
  },
  progressTrack: {
    height: "10px",
    background: "#e2e8f0",
    borderRadius: "999px",
    overflow: "hidden",
    marginBottom: "22px",
  },
  progressFill: {
    height: "100%",
    borderRadius: "999px",
    background: "linear-gradient(90deg, #2563eb, #14b8a6)",
  },
  badgeRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "18px",
  },
  badge: {
    padding: "8px 14px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 800,
    letterSpacing: "0.3px",
  },
  questionLabel: {
    margin: "0 0 10px",
    color: "#64748b",
    fontSize: "13px",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.7px",
  },
  title: {
    margin: "0 0 14px",
    color: "#0f172a",
    fontSize: "30px",
    lineHeight: 1.3,
    fontWeight: 800,
    letterSpacing: "-0.8px",
  },
  description: {
    margin: 0,
    color: "#475569",
    fontSize: "15px",
    lineHeight: 1.8,
  },
};

const QuestionCard = ({
  questionIndex,
  totalQuestions,
  topic,
  difficulty = "Medium",
  company = "PrepPilot AI",
  questionText,
  description,
}) => {
  const topicColor = getTopicColor(topic);
  const difficultyColor = getDifficultyColor(difficulty);
  const progressPercent = ((questionIndex + 1) / totalQuestions) * 100;

  return (
    <div style={styles.card}>
      <div style={styles.progressTrack}>
        <div
          style={{
            ...styles.progressFill,
            width: `${progressPercent}%`,
          }}
        />
      </div>

      <div style={styles.badgeRow}>
        <span
          style={{
            ...styles.badge,
            background: topicColor.bg,
            color: topicColor.text,
          }}
        >
          {topic}
        </span>

        <span
          style={{
            ...styles.badge,
            background: difficultyColor.bg,
            color: difficultyColor.text,
          }}
        >
          {difficulty}
        </span>

        <span
          style={{
            ...styles.badge,
            background: "linear-gradient(135deg, #e0f2fe, #ccfbf1)",
            color: "#0f172a",
          }}
        >
          {company}
        </span>
      </div>

      <p style={styles.questionLabel}>Interview Question</p>
      <h2 style={styles.title}>{questionText}</h2>

      {description && <p style={styles.description}>{description}</p>}
    </div>
  );
};

export default QuestionCard;
