import { useState } from "react";
import { bookTicketApi } from "../api/tickets.api";
import Layout from "../components/Layout";

const BookTicketPage = () => {
  const [seatAllocationId, setSeatId] = useState("");

  const book = async () => {
    await bookTicketApi({
      seatAllocationId: Number(seatAllocationId),
      passenger: {
        name: "Test User",
        age: 25,
        gender: "MALE",
      },
    });
    alert("Ticket Booked!");
  };

  return (
    <Layout>
      <h2 className="text-xl mb-4">Book Ticket</h2>
      <input
        className="border p-2 mr-3"
        placeholder="Seat Allocation ID"
        onChange={(e) => setSeatId(e.target.value)}
      />
      <button className="bg-green-600 text-white p-2" onClick={book}>
        Book
      </button>
    </Layout>
  );
};

export default BookTicketPage;
