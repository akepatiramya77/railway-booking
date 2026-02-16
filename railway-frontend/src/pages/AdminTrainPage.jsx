import { useEffect, useState } from "react";
import { getTrains, createTrain, deleteTrain } from "../api/trains.api";

export default function AdminTrainPage() {
  const [trains, setTrains] = useState([]);
  const [form, setForm] = useState({
    trainNumber: "",
    trainName: "",
    source: "",
    destination: "",
  });

  const loadTrains = async () => {
    const res = await getTrains();
    setTrains(res.data);
  };

  useEffect(() => {
    loadTrains();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTrain(form);
    setForm({
      trainNumber: "",
      trainName: "",
      source: "",
      destination: "",
    });
    loadTrains();
  };

  const handleDelete = async (id) => {
    await deleteTrain(id);
    loadTrains();
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-8">
        Train Management
      </h1>

      {/* Create Train */}
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-lg p-6 rounded-xl mb-8 space-y-4"
      >
        <div className="grid grid-cols-2 gap-4">
          <input
            placeholder="Train Number"
            value={form.trainNumber}
            onChange={(e) =>
              setForm({ ...form, trainNumber: e.target.value })
            }
            className="p-3 rounded bg-white/20"
            required
          />

          <input
            placeholder="Train Name"
            value={form.trainName}
            onChange={(e) =>
              setForm({ ...form, trainName: e.target.value })
            }
            className="p-3 rounded bg-white/20"
            required
          />

          <input
            placeholder="Source"
            value={form.source}
            onChange={(e) =>
              setForm({ ...form, source: e.target.value })
            }
            className="p-3 rounded bg-white/20"
            required
          />

          <input
            placeholder="Destination"
            value={form.destination}
            onChange={(e) =>
              setForm({ ...form, destination: e.target.value })
            }
            className="p-3 rounded bg-white/20"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Add Train
        </button>
      </form>

      {/* Train List */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/20">
              <th className="py-2">Number</th>
              <th>Name</th>
              <th>Source</th>
              <th>Destination</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {trains.map((train) => (
              <tr key={train.trainId} className="border-b border-white/10">
                <td className="py-3">{train.trainNumber}</td>
                <td>{train.trainName}</td>
                <td>{train.source}</td>
                <td>{train.destination}</td>
                <td>
                  <button
                    onClick={() => handleDelete(train.trainId)}
                    className="text-red-400 hover:text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
