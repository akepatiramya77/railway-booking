export default function UserDashboard() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">User Dashboard</h2>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold mb-2">My Tickets</h3>
          <p className="text-2xl text-blue-400">3 Active</p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Upcoming Trips</h3>
          <p className="text-2xl text-green-400">2 Scheduled</p>
        </div>
      </div>
    </div>
  );
}
