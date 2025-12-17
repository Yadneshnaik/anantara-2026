export default function Schedule() {
  return (
    <div className="container page-content">
      <h2 className="text-center mb-5">Event Schedule</h2>

      {/* DAY 1 */}
      <h4 className="mb-3 text-warning">Day 1</h4>
      <table className="table table-dark table-striped">
        <thead>
          <tr>
            <th>Event</th>
            <th>Time</th>
            <th>Venue</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Inaugural</td><td>8:30 – 9:00 AM</td><td>Conference Hall</td></tr>
          <tr><td>Entry Parade</td><td>9:00 – 10:00 AM</td><td>Parking Lot</td></tr>
          <tr><td>Tug of War</td><td>11:00 – 12:30 PM</td><td>Open Ground</td></tr>
          <tr><td>Mr & Miss Indus</td><td>2:00 – 3:30 PM</td><td>On Stage</td></tr>
          <tr><td>Battle of Moves</td><td>4:00 – 5:00 PM</td><td>On Stage</td></tr>
        </tbody>
      </table>

      {/* DAY 2 */}
      <h4 className="mt-5 mb-3 text-warning">Day 2</h4>
      <table className="table table-dark table-striped">
        <thead>
          <tr>
            <th>Event</th>
            <th>Time</th>
            <th>Venue</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Box Theatre</td><td>10:00 – 11:30 AM</td><td>Black Box</td></tr>
          <tr><td>Indus Beat</td><td>11:00 – 12:30 PM</td><td>On Stage</td></tr>
          <tr><td>Ancient Runway</td><td>5:00 PM onwards</td><td>On Stage</td></tr>
          <tr><td>DJ Night</td><td>6:30 – 8:00 PM</td><td>On Stage</td></tr>
          <tr><td>Prize Distribution</td><td>8:00 – 9:00 PM</td><td>On Stage</td></tr>
        </tbody>
      </table>
    </div>
  );
}
