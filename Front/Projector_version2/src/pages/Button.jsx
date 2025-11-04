import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const Button = () => {
  const { projectorId } = useParams();
  const [buttonData, setButtonData] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    sNo: "",
    name: "",
    hexCode: "",
    rawData: "",
    action: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchButtonDetails();
  }, []);

  const fetchButtonDetails = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/buttons/${projectorId}`);
      setButtonData(res.data);
    } catch (err) {
      console.error("Error fetching button details:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:5000/api/buttons/${projectorId}`, formData);
      setFormData({ sNo: "", name: "", hexCode: "", rawData: "", action: "" });
      setShowForm(false);
      fetchButtonDetails(); 
    } catch (err) {
      console.error("Error adding button:", err);
    }
  };

  if (!buttonData) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl text-blue-600">Loading Button Details...</h2>
      </div>
    );
  }

  return (
    <div className="p-8 text-black">
      <h1 className="text-3xl font-bold text-center mb-4 text-blue-700">
        {buttonData.projectorName} ({buttonData.projectorId})
      </h1>

      
      <div className="flex justify-start mb-6">
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Button
        </button>
      </div>

    
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96 text-black">
            <h3 className="text-2xl font-bold mb-4">Add New Button</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {["sNo", "name", "hexCode", "rawData", "action"].map((field) => (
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

      
      <table className="min-w-full border border-black text-black">
        <thead className="bg-blue-600 text-white">
          <tr>
            {["S.No", "Name", "Hex Code", "Raw Data", "Action"].map((header) => (
              <th key={header} className="px-4 py-2 border border-black">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {buttonData.buttons.map((btn) => (
            <tr key={btn.sNo} className="text-center hover:bg-gray-100">
              <td className="border border-black px-4 py-2">{btn.sNo}</td>
              <td className="border border-black px-4 py-2">{btn.name}</td>
              <td className="border border-black px-4 py-2">{btn.hexCode}</td>
              <td className="border border-black px-4 py-2">{btn.rawData}</td>
              <td className="border border-black px-4 py-2">{btn.action}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-center mt-6">
        <button
          onClick={() => navigate("/projector")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Back to Projector List
        </button>
      </div>
    </div>
  );
};

export default Button;
