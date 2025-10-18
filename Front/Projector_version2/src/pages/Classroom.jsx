import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Classroom = () => {
  const [classrooms, setClassrooms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    classroom: '',
    name: '',
    projectorId: '',
  });

  const API_URL = 'http://localhost:5000/api/classrooms';

  useEffect(() => {
    axios.get(API_URL)
      .then(res => setClassrooms(res.data))
      .catch(err => console.log('Error fetching classrooms:', err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post(API_URL, formData)
      .then(res => {
        setClassrooms([...classrooms, res.data]);
        setFormData({ classroom: '', name: '', projectorId: '' });
        setShowForm(false);
      })
      .catch(err => console.log('Error adding classroom:', err));
  };

  const handleDelete = (id) => {
    axios.delete(`${API_URL}/${id}`)
      .then(() => setClassrooms(classrooms.filter(c => c.id !== id)))
      .catch(err => console.log('Error deleting classroom:', err));
  };

  return (
    <div className="p-8 text-black">
      <div className="mb-6">
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Classroom
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96 text-black">
            <h3 className="text-2xl font-bold mb-4">Add New Classroom</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {['classroom', 'name', 'projectorId'].map(field => (
                <input
                  key={field}
                  type="text"
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  required
                  className="border border-black px-3 py-1 rounded text-black"
                />
              ))}

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-400 text-white px-4 py-1 rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="overflow-x-auto mt-6">
        <table className="min-w-full border border-black text-black">
          <thead className="bg-blue-600 text-white">
            <tr>
              {['S.No','Classroom','Name','Projector ID','Action'].map(h => (
                <th key={h} className="px-4 py-2 border border-black">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {classrooms.length ? (
              classrooms.map((c, i) => (
                <tr key={c.id} className="text-center hover:bg-gray-100">
                  <td className="px-4 py-2 border border-black">{i + 1}</td>
                  <td className="px-4 py-2 border border-black">{c.classroom}</td>
                  <td className="px-4 py-2 border border-black">{c.name}</td>
                  <td className="px-4 py-2 border border-black">{c.projectorId}</td>
                  <td className="px-4 py-2 border border-black">
                    <button
                      onClick={() => handleDelete(c.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center px-4 py-2 border border-black">
                  No classrooms found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Classroom;
