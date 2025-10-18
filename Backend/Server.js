import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

let classrooms = [
  {id: 1, classroom: "LTC101", name: "CSE-AIDS", projectorId: "PRJ101"},
  {id: 2, classroom: "LTC102", name: "CSE-IOT", projectorId: "PRJ102"},
];

let projectors = [
  {id: 1, projectorId: "PRJ101", name: "Epson Model1", protocol: "HDMI", bits: "8-bit", frequency: "60Hz", buttons: "Power, Input"},
  {id: 2, projectorId: "PRJ102", name: "Epson Model2", protocol: "HDMI", bits: "10-bit", frequency: "75Hz", buttons: "Power, Menu"},
];

let sessions = [
  {id: 1, date: '2025-10-18', staffName: 'Akash Ragav', classroom: 'LTC101', sessionStart: '09:00', sessionEnd: '10:00', duration: '1 hour'},
  { id: 2, date: '2025-10-18', staffName: 'Tkt', classroom: 'SOC102', sessionStart: '10:00', sessionEnd: '11:00', duration: '1 hour'},
  {id: 3, date: '2025-10-17', staffName: 'Baggs', classroom: 'SOC03', sessionStart: '11:00', sessionEnd: '12:00', duration: '1h'},
  {id: 4, date: '2025-10-18', staffName: 'Rabbi', classroom: 'SOC104', sessionStart: '12:00', sessionEnd: '13:30', duration: '1.5h'},
  { id: 5, date: '2025-10-19', staffName: 'Achuthan', classroom: 'LTC105', sessionStart: '09:30', sessionEnd: '10:30', duration: '1h'},
  {id: 6, date: '2025-10-20', staffName: 'Anirudh', classroom: 'LTC106', sessionStart: '14:00', sessionEnd: '15:30', duration: '1.5h'},
];

let users = [
  {id: 1, staffId: "staff101", name: "Akash Ragav", role: "Admin", designation: "Professor", mail: "akash@gmail.com"},
  {id: 2, staffId: "staff102", name: "TKT", role: "User", designation: "Lecturer", mail: "tkt@gmail.com"},
];

app.get("/api/classrooms", (req, res) => res.json(classrooms));

app.post("/api/classrooms", (req, res) => {
  const newItem = { id: Date.now(), ...req.body };
  classrooms.push(newItem);
  res.json(newItem);
});

app.delete("/api/classrooms/:id", (req, res) => {
  const id = parseInt(req.params.id);
  classrooms = classrooms.filter((c) => c.id !== id);
  res.json({ success: true });
});

app.get("/api/projectors", (req, res) => res.json(projectors));

app.post("/api/projectors", (req, res) => {
  const newItem = { id: Date.now(), ...req.body };
  projectors.push(newItem);
  res.json(newItem);
});

app.delete("/api/projectors/:id", (req, res) => {
  const id = parseInt(req.params.id);
  projectors = projectors.filter((p) => p.id !== id);
  res.json({ success: true });
});

app.get("/api/sessions", (req, res) => {
  const { date } = req.query;
  if (date) {
    const filtered = sessions.filter(s => s.date === date);
    return res.json(filtered);
  }
  res.json(sessions); 
});

app.post("/api/sessions", (req, res) => {
  const newSession = { id: Date.now(), ...req.body };
  sessions.push(newSession);
  res.json(newSession);
});

app.delete("/api/sessions/:id", (req, res) => {
  const id = parseInt(req.params.id);
  sessions = sessions.filter((s) => s.id !== id);
  res.json({ success: true });
});

app.get("/api/users", (req, res) => res.json(users));

app.post("/api/users", (req, res) => {
  const newUser = { id: Date.now(), ...req.body };
  users.push(newUser);
  res.json(newUser);
});

app.delete("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  users = users.filter((u) => u.id !== id);
  res.json({ success: true });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
