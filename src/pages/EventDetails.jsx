import { useParams, useNavigate, Link } from "react-router-dom";

export default function EventDetails() {
  const { eventSlug } = useParams();
  const navigate = useNavigate();

  const eventRules = {
    /* ===== ON STAGE ===== */
    "indus-opinion-clash": {
      title: "Indus Opinion Clash – Debate",
      rules: [
        "2 participants per team",
        "10 minutes total time",
        "No electronic devices",
        "Judging on logic & clarity"
      ]
    },

    "shark-tank": {
      title: "Shark Tank",
      rules: [
        "1–3 participants",
        "20 min pitch + 5 min Q&A",
        "Original ideas only"
      ]
    },

    "mr-miss-indus": {
      title: "Mr & Miss Indus",
      rules: [
        "1 Male + 1 Female",
        "Multiple rounds",
        "No vulgarity"
      ]
    },

    "battle-of-moves": {
      title: "Battle of Moves",
      rules: [
        "1–2 minutes performance",
        "Judged on energy & originality"
      ]
    },

    "rap-battle": {
      title: "Rap Battle",
      rules: [
        "2–3 minutes",
        "Original lyrics only",
        "No abusive language"
      ]
    },

    "indus-beat": {
      title: "Indus Beat",
      rules: [
        "6–12 participants",
        "6 minutes max",
        "Theme: Indus Civilization"
      ]
    },

    "ancient-runway": {
      title: "Ancient Runway",
      rules: [
        "10–12 participants",
        "12 minutes total",
        "Historical theme only"
      ]
    },

    "anantara-got-talent": {
      title: "Anantara Got Talent",
      rules: [
        "1 minute performance",
        "Any safe talent"
      ]
    },

    /* ===== OFF STAGE ===== */
    "entry-parade": {
      title: "Entry Parade",
      rules: [
        "College-wise parade",
        "Discipline mandatory"
      ]
    },

    "tug-of-war": {
      title: "Tug of War",
      rules: [
        "Team of 8",
        "Best of 3 rounds"
      ]
    },

    "third-degree": {
      title: "Third Degree",
      rules: [
        "Team-based quiz",
        "No external help"
      ]
    },

    "control-cricket": {
      title: "Control Cricket",
      rules: [
        "Limited overs",
        "Fair play rules apply"
      ]
    },

    "strong-man-woman": {
      title: "Strong Man & Strong Woman",
      rules: [
        "Weight categories",
        "Safety rules mandatory"
      ]
    },

    "treasure-hunt": {
      title: "Treasure Hunt",
      rules: [
        "Team of 3–5",
        "Mobile phones not allowed"
      ]
    },

    "surprise-event": {
      title: "Surprise Event",
      rules: [
        "Rules announced on spot"
      ]
    },

    /* ===== PRE EVENTS ===== */
    "frames-forgotten-valley": {
      title: "Frames of Forgotten Valley",
      rules: [
        "Photography contest",
        "Original photos only"
      ]
    },

    "banners-harappan": {
      title: "Banners of Harappan",
      rules: [
        "Theme-based banner",
        "Team or individual"
      ]
    },

    "ice-breaking": {
      title: "Ice Breaking Challenge",
      rules: [
        "Fun group activity",
        "Participation mandatory"
      ]
    }
  };

  const event = eventRules[eventSlug];

  if (!event) {
    return <h4 className="text-center">Rules coming soon</h4>;
  }

  return (
    <div className="container page-content mb-4">

      {/* BACK BUTTON */}
      <button
        className="btn btn-outline-light btn-sm d-flex align-items-center px-3 py-1"
        style={{ height: "34px" }}
        onClick={() => navigate("/events")}
      >
        ← Back
      </button>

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
      <Link
        className="btn btn-outline-light btn-sm mt-3 w-100 py-2">Register</Link>
    </div>
  );
}
