import React, { useReducer } from "react";

// ---------- Initial Data ----------
const students = ["Rahul", "Priya", "Arjun", "Sneha"];

// ---------- Reducer Function ----------
function attendanceReducer(state, action) {
  switch (action.type) {
    case "PRESENT":
      return [...state, { name: action.name, status: "Present" }];
    case "ABSENT":
      return [...state, { name: action.name, status: "Absent" }];
    case "RESET":
      return [];
    default:
      return state;
  }
}

// ---------- Main Component ----------
export default function App() {
  const [attendance, dispatch] = useReducer(attendanceReducer, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Attendance System</h2>

      <h3>Student List:</h3>
      {students.map((s, index) => (
        <div key={index} style={{ marginBottom: "8px" }}>
          {s}
          <button
            onClick={() => dispatch({ type: "PRESENT", name: s })}
            style={{ marginLeft: "10px" }}
          >
            Present
          </button>

          <button
            onClick={() => dispatch({ type: "ABSENT", name: s })}
            style={{ marginLeft: "10px" }}
          >
            Absent
          </button>
        </div>
      ))}

      <button
        onClick={() => dispatch({ type: "RESET" })}
        style={{ marginTop: "15px" }}
      >
        Reset
      </button>

      <h3 style={{ marginTop: "20px" }}>Final Attendance:</h3>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {attendance.map((item, i) => (
            <tr key={i}>
              <td>{item.name}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
