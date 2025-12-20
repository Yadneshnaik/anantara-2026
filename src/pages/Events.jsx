import { useState } from "react";
import { Link } from "react-router-dom";

export default function Events() {
  const [activeTab, setActiveTab] = useState("onstage");

  const eventsData = {
    onstage: [
      { title: "Indus Opinion Clash", slug: "indus-opinion-clash" },
      { title: "Shark Tank", slug: "shark-tank" },
      { title: "Mr & Miss Indus", slug: "mr-miss-indus" },
      { title: "Battle of Moves", slug: "battle-of-moves" },
      { title: "Rap Battle", slug: "rap-battle" },
      { title: "Indus Beat", slug: "indus-beat" },
      { title: "Ancient Runway", slug: "ancient-runway" },
      { title: "Anantara Got Talent", slug: "anantara-got-talent" }
    ],

    offstage: [
      { title: "Entry Parade", slug: "entry-parade" },
      { title: "Tug of War", slug: "tug-of-war" },
      { title: "Third Degree", slug: "third-degree" },
      { title: "Control Cricket", slug: "control-cricket" },
      { title: "Strong Man & Strong Woman", slug: "strong-man-woman" },
      { title: "Treasure Hunt", slug: "treasure-hunt" },
      { title: "Surprise Event", slug: "surprise-event" }
    ],

    pre: [
      { title: "Frames of Forgotten Valley", slug: "frames-forgotten-valley" },
      { title: "Banners of Harappan", slug: "banners-harappan" },
      { title: "Ice Breaking Challenge", slug: "ice-breaking" }
    ]
  };

  return (
    <div className="container page-content py-5">

      <h2 className="text-center mb-4">Events</h2>

      {/* TABS */}
      <div className="d-flex justify-content-center gap-3 mb-4 flex-wrap">
        {["onstage", "offstage", "pre"].map(tab => (
          <button
            key={tab}
            className={`btn ${activeTab === tab ? "btn-light" : "btn-outline-light"}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "onstage" ? "On Stage" : tab === "offstage" ? "Off Stage" : "Pre Events"}
          </button>
        ))}
      </div>

      {/* EVENTS */}
      <div className="row justify-content-center">
        {eventsData[activeTab].map((event, index) => (
          <div key={index} className="col-md-4 col-sm-6 mb-4">
            <div className="card bg-transparent text-white h-100 border-light">
              <div className="card-body text-center">
                <h5 className="card-title">{event.title}</h5>

                <Link
                  to={`/event/${event.slug}`}
                  className="btn btn-outline-light btn-sm mt-3"
                >
                  View Rules
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
