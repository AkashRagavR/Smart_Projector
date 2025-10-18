import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Home = () => {
  const [sessions, setSessions] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [date, setDate] = useState('');

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = (filterDate = '') => {
    const url = filterDate ? `http://localhost:5000/api/sessions?date=${filterDate}` : 'http://localhost:5000/api/sessions';
    
    axios.get(url)
      .then(res => {
        setSessions(res.data);
        setFiltered(res.data);
      })
      .catch(err => console.log(err));
  };

  const onDateChange = (e) => {
    const selected = e.target.value;
    setDate(selected);
    loadSessions(selected);
  };

  const deleteSession = (id) => {
    axios.delete(`http://localhost:5000/api/sessions/${id}`)
      .then(() => {
        const updated = sessions.filter(s => s.id !== id);
        setSessions(updated);
        setFiltered(date ? updated.filter(s => s.date === date) : updated);
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="p-8 text-black">
      <div className="mb-6 flex items-center gap-4">
        <label className="font-semibold">Select Date:</label>
        <input 
          type="date" 
          value={date} 
          onChange={onDateChange} 
          className="border border-gray-300 px-3 py-1 rounded"
        />
        <button 
          onClick={() => onDateChange({ target: { value: '' } })} 
          className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
        >
          Show All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-2 border">S.No</th>
              <th className="px-4 py-2 border">Date</th>
              <th className="px-4 py-2 border">Staff Name</th>
              <th className="px-4 py-2 border">Classroom</th>
              <th className="px-4 py-2 border">Start</th>
              <th className="px-4 py-2 border">End</th>
              <th className="px-4 py-2 border">Duration</th>
              <th className="px-4 py-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length ? (
              filtered.map((s, i) => (
                <tr key={s.id} className="text-center hover:bg-gray-100">
                  <td className="px-4 py-2 border">{i + 1}</td>
                  <td className="px-4 py-2 border">{s.date}</td>
                  <td className="px-4 py-2 border">{s.staffName}</td>
                  <td className="px-4 py-2 border">{s.classroom}</td>
                  <td className="px-4 py-2 border">{s.sessionStart}</td>
                  <td className="px-4 py-2 border">{s.sessionEnd}</td>
                  <td className="px-4 py-2 border">{s.duration}</td>
                  <td className="px-4 py-2 border">
                    <button 
                      onClick={() => deleteSession(s.id)} 
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center px-4 py-2 border">
                  No sessions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Home;
