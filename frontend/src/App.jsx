import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    empId: "",
    department: "",
    shift: "",
  });
  const [records, setRecords] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const markAttendance = async () => {
    if (!form.name.trim() || !form.empId.trim()) return;
    await fetch("http://localhost:5000/attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", empId: "", department: "", shift: "" });
    loadAttendance();
  };

  const loadAttendance = async () => {
    const res = await fetch("http://localhost:5000/attendance");
    const data = await res.json();
    setRecords(data);
  };

  useEffect(() => {
    loadAttendance();
  }, []);

  return (
    <div className="container">
      <h1>🏭 Factory Attendance System</h1>

      <div className="form">
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Worker Name"
        />
        <input
          type="text"
          name="empId"
          value={form.empId}
          onChange={handleChange}
          placeholder="Employee ID"
        />
        <input
          type="text"
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="Department"
        />
        <select name="shift" value={form.shift} onChange={handleChange}>
          <option value="">Select Shift</option>
          <option value="Morning">Morning</option>
          <option value="Evening">Evening</option>
          <option value="Night">Night</option>
        </select>

        <button onClick={markAttendance}>Mark Attendance</button>
      </div>

      <h3>Attendance Records</h3>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Shift</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{r.empId}</td>
                <td>{r.name}</td>
                <td>{r.department}</td>
                <td>{r.shift}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
