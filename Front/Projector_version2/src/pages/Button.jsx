import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const Button = () => {
  const { projectorId } = useParams();
  const [buttons, setButtons] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    hex_code: "",
    row: "",
    column: "",
    column_span: "",
    colour: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchButtons();
  }, []);

  const fetchButtons = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/buttons/projector/${projectorId}`);
      setButtons(res.data);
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
      await axios.post(`http://localhost:5000/api/buttons`, {
        ...formData,
        projector_id: projectorId, 
      });
      setFormData({
        name: "",
        hex_code: "",
        row: "",
        column: "",
        column_span: "",
        colour: "",
      });
      setShowForm(false);
      fetchButtons();
    } catch (err) {
      console.error("Error adding button:", err);
    }
  };

  return (
    <div className="p-8 text-black">
      <h1 className="text-3xl font-bold text-center mb-4 text-blue-700">
        Projector ID: {projectorId}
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
              {["name", "hex_code", "row", "column", "column_span", "colour"].map((field) => (
                <input
                  key={field}
                  type="text"
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  placeholder={field.replace("_", " ").toUpperCase()}
                  required={["name", "hex_code"].includes(field)}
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
            {["ID", "Name", "Hex Code", "Row", "Column", "Column Span", "Colour"].map((header) => (
              <th key={header} className="px-4 py-2 border border-black">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {buttons.length > 0 ? (
            buttons.map((btn) => (
              <tr key={btn.id} className="text-center hover:bg-gray-100">
                <td className="border border-black px-4 py-2">{btn.id}</td>
                <td className="border border-black px-4 py-2">{btn.name}</td>
                <td className="border border-black px-4 py-2">{btn.hex_code}</td>
                <td className="border border-black px-4 py-2">{btn.row || "-"}</td>
                <td className="border border-black px-4 py-2">{btn.column || "-"}</td>
                <td className="border border-black px-4 py-2">{btn.column_span || "-"}</td>
                <td className="border border-black px-4 py-2">{btn.colour || "-"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center py-3">
                No buttons found for this projector.
              </td>
            </tr>
          )}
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
