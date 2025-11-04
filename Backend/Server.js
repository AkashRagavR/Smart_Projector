const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Sample Projector Data
let projectors = [
  { id: 1, projectorId: "PRJ101", name: "Epson X200", protocol: "NEC", bits: 32, frequency: 38000, buttons: 4 },
  { id: 2, projectorId: "PRJ102", name: "BenQ HD", protocol: "Sony", bits: 36, frequency: 40000, buttons: 3 },
];

// Button data by projectorId
let buttonDetails = {
  PRJ101: {
    projectorId: "PRJ101",
    projectorName: "Epson X200",
    buttons: [
      { sNo: 1, name: "Power", hexCode: "0xA90", rawData: "10101010", action: "Toggle Power" },
      { sNo: 2, name: "Input", hexCode: "0xB80", rawData: "11001100", action: "Switch Input" },
      { sNo: 3, name: "Menu", hexCode: "0xC70", rawData: "11100011", action: "Open Menu" },
    ],
  },
  PRJ102: {
    projectorId: "PRJ102",
    projectorName: "BenQ HD",
    buttons: [
      { sNo: 1, name: "Power", hexCode: "0xAA0", rawData: "10100101", action: "Toggle Power" },
      { sNo: 2, name: "Volume Up", hexCode: "0xBB1", rawData: "11001010", action: "Increase Volume" },
      { sNo: 3, name: "Volume Down", hexCode: "0xCC2", rawData: "11110000", action: "Decrease Volume" },
    ],
  },
};

// GET all projectors
app.get("/api/projectors", (req, res) => {
  res.json(projectors);
});

// POST new projector
app.post("/api/projectors", (req, res) => {
  const newProjector = { id: Date.now(), ...req.body };
  projectors.push(newProjector);
  res.json(newProjector);
});

// DELETE projector
app.delete("/api/projectors/:id", (req, res) => {
  const id = parseInt(req.params.id);
  projectors = projectors.filter(p => p.id !== id);
  res.sendStatus(204);
});

// GET button details by projectorId
app.get("/api/buttons/:projectorId", (req, res) => {
  const { projectorId } = req.params;
  const data = buttonDetails[projectorId];
  if (!data) return res.status(404).json({ message: "No button data found" });
  res.json(data);
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
