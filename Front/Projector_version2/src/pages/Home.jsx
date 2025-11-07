import React, { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [logs, setLogs] = useState([]);
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    fetchLogs();
  }, []);


  const fetchLogs = async (filterDate = "") => {
    setLoading(true);
    try {
      const url = filterDate
        ? `http://localhost:5000/api/logs/date?date=${filterDate}`
        : "http://localhost:5000/api/logs";

      const res = await axios.get(url);
      setLogs(res.data);
    } catch (err) {
      console.error("Error fetching logs:", err);
    } finally {
      setLoading(false);
    }
  };

 
  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);
    fetchLogs(selectedDate);
  };


  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this log?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/logs/${id}`);
      setLogs((prev) => prev.filter((log) => log.id !== id));
    } catch (err) {
      console.error("Error deleting log:", err);
    }
  };

  return (
    <div className="p-8 text-black">
      <div className="mb-6 flex items-center gap-4">
        <label className="font-semibold">Select Date:</label>
        <input
          type="date"
          value={date}
          onChange={handleDateChange}
          className="border border-gray-300 px-3 py-1 rounded"
        />
        <button
          onClick={() => {
            setDate("");
            fetchLogs("");
          }}
          className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
        >
          Show All
        </button>
      </div>

      {loading ? (
        <p className="text-center text-gray-600">Loading logs...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-4 py-2 border">S.No</th>
                <th className="px-4 py-2 border">Timestamp</th>
                <th className="px-4 py-2 border">Staff ID</th>
                <th className="px-4 py-2 border">Classroom</th>
                <th className="px-4 py-2 border">Start Time</th>
                <th className="px-4 py-2 border">End Time</th>
                <th className="px-4 py-2 border">Duration</th>
                <th className="px-4 py-2 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {logs.length > 0 ? (
                logs.map((log, index) => (
                  <tr key={log.id} className="text-center hover:bg-gray-100">
                    <td className="px-4 py-2 border">{index + 1}</td>
                    <td className="px-4 py-2 border">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="px-4 py-2 border">{log.staff_id}</td>
                    <td className="px-4 py-2 border">{log.classroom_name}</td>
                    <td className="px-4 py-2 border">{log.start_time}</td>
                    <td className="px-4 py-2 border">{log.end_time}</td>
                    <td className="px-4 py-2 border">{log.duration}</td>
                    <td className="px-4 py-2 border">
                      <button
                        onClick={() => handleDelete(log.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center py-4 text-gray-600">
                    No logs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Home;
