import { useParams } from "react-router-dom";

export default function EventRegister() {
  const { eventSlug } = useParams();

  return (
    <div className="container page-content">
      <h2 className="text-center mb-4 text-uppercase">
        Register for {eventSlug.replace(/-/g, " ")}
      </h2>

      <form className="col-md-6 mx-auto bg-dark p-4 rounded shadow">
        <div className="mb-3">
          <label className="form-label text-white">College Name</label>
          <input type="text" className="form-control" required />
        </div>

        <div className="mb-3">
          <label className="form-label text-white">Participant Name</label>
          <input type="text" className="form-control" required />
        </div>

        <div className="mb-3">
          <label className="form-label text-white">Email</label>
          <input type="email" className="form-control" required />
        </div>

        <div className="mb-3">
          <label className="form-label text-white">Contact Number</label>
          <input type="tel" className="form-control" required />
        </div>

        <button className="btn btn-success w-100">
          Submit Registration
        </button>
      </form>
    </div>
  );
}
