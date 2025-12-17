import { useParams } from "react-router-dom";

export default function EventDetails() {
  const { eventSlug } = useParams();

  const eventRules = {
    "indus-opinion-clash": {
      title: "Indus Opinion Clash – Debate",
      rules: [
        "2 participants per team",
        "Total time: 10 minutes",
        "No electronic devices allowed",
        "No vulgarity or personal attacks",
        "Judging based on clarity, logic, and oratory"
      ]
    },

    "shark-tank": {
      title: "Shark Tank",
      rules: [
        "1–3 participants per team",
        "Pitch duration: 20 minutes",
        "Q&A: 5 minutes",
        "Original ideas only",
        "Judged on innovation, feasibility & presentation"
      ]
    },

    "mr-miss-indus": {
      title: "Mr & Miss Indus",
      rules: [
        "1 Male + 1 Female per team",
        "3 rounds across 2 days",
        "No vulgarity in costume or performance",
        "Only one winner crowned"
      ]
    },

    "battle-of-moves": {
      title: "Battle of Moves",
      rules: [
        "1–2 minutes per dancer",
        "No unsafe or vulgar dance moves",
        "Judged on energy, originality & technique"
      ]
    },

    "rap-battle": {
      title: "Rap Battle",
      rules: [
        "2–3 minutes per participant",
        "Lyrics must be original",
        "No abusive or hate speech",
        "Judged on lyrics, flow & crowd engagement"
      ]
    },

    "indus-beat": {
      title: "Indus Beat (Group Dance)",
      rules: [
        "6–12 participants",
        "6 minutes performance time",
        "No vulgarity or risky elements",
        "Theme must showcase Indus Civilization"
      ]
    },

    "ancient-runway": {
      title: "Ancient Runway",
      rules: [
        "10–12 participants including narrator",
        "12 minutes total time",
        "Theme: Rise, Revival & Royalty of Indus Era",
        "No harmful props or vulgar acts"
      ]
    },

    "anantara-got-talent": {
      title: "Anantara Got Talent",
      rules: [
        "1 minute performance only",
        "Any safe talent allowed",
        "No vulgarity or unsafe props"
      ]
    }
  };

  const event = eventRules[eventSlug];

  if (!event) {
    return (
      <div className="container page-content text-center">
        <h3>Event details coming soon</h3>
      </div>
    );
  }

  return (
    <div className="container page-content">
      <h2 className="text-center mb-4">{event.title}</h2>

      <ul className="list-group list-group-flush">
        {event.rules.map((rule, i) => (
          <li
            key={i}
            className="list-group-item bg-transparent text-white"
          >
            {rule}
          </li>
        ))}
      </ul>
    </div>
  );
}
