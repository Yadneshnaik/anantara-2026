import { useParams, Link } from "react-router-dom";

export default function EventCategory() {
  const { type } = useParams();

  const events = {
    onstage: [
      "Indus Opinion Clash",
      "Shark Tank",
      "Mr & Miss Indus",
      "Battle of Moves",
      "Rap Battle",
      "Indus Beat",
      "Ancient Runway",
      "Anantara Got Talent"
    ],
    offstage: [
      "Entry Parade",
      "Tug of War",
      "Third Degree",
      "Control Cricket",
      "Strong Man & Strong Women",
      "Treasure Hunt",
      "Surprise Event"
    ],
    pre: [
      "Frames of Forgotten Valley",
      "Banners of Harappan",
      "Ice Breaker",
      "Best Out of Waste"
    ]
  };

  const slugify = (text) =>
    text.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-");

  return (
    <div className="container page-content">
      <h2 className="text-center mb-4 text-uppercase">{type} Events</h2>

      <div className="row">
        {events[type]?.map((event, i) => {
          const slug = slugify(event);

          return (
            <div className="col-md-4 mb-3" key={i}>
              <div className="card bg-dark text-white h-100 shadow">
                <div className="card-body text-center">
                  <h5>{event}</h5>

                  <Link
                    to={`/event/${slug}`}
                    className="btn btn-outline-info btn-sm mt-2 me-2"
                  >
                    Know More
                  </Link>

                  <Link
                    to={`/register/${slug}`}
                    className="btn btn-success btn-sm mt-2"
                  >
                    Register
                  </Link>

                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
