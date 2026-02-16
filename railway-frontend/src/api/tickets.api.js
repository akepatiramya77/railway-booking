import axios from "./axios";

export const bookTicketApi = (data) =>
  axios.post("/tickets/book", data);

export const getMyBookingsApi = (page = 1, limit = 10) =>
  axios.get(`/tickets/my-bookings?page=${page}&limit=${limit}`);

export const getTicketByPnrApi = (pnr) =>
  axios.get(`/tickets/pnr/${pnr}`);

export const cancelTicketApi = (pnr) =>
  axios.post(`/tickets/cancel/${pnr}`);
