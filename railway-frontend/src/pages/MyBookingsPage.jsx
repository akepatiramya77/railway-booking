import { useEffect, useState } from "react";
import { getMyBookingsApi } from "../api/tickets.api";

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const res = await getMyBookingsApi();
      setBookings(res.data.data);
    };
    fetchBookings();
  }, []);

  return (
    <div className="card">
      <h2>My Bookings</h2>

      {bookings.map((ticket) => (
        <div key={ticket.ticketId}>
          <p>PNR: {ticket.pnr}</p>
          <p>Status: {ticket.status}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
