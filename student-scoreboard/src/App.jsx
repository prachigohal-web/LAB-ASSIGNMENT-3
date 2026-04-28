import React, { useState } from "react";
import AddStudentForm from "./components/AddStudentForm";
import StudentTable from "./components/StudentTable";
import "./styles/style.css";

function App() {
  const [students, setStudents] = useState([
    { name: "Rahul", score: 50 },
    { name: "Priya", score: 30 }
  ]);

  const addStudent = (name, score) => {
    setStudents([...students, { name, score }]);
  };

  const updateScore = (index, newScore) => {
    const updated = [...students];
    updated[index].score = newScore;
    setStudents(updated);
  };

  // Stats
  const total = students.length;
  const passed = students.filter(s => s.score >= 40).length;
  const avg =
    total > 0
      ? Math.round(
          students.reduce((sum, s) => sum + s.score, 0) / total
        )
      : 0;

  return (
    <div className="app">
      <h1 className="title">STUDENT SCOREBOARD</h1>

      <AddStudentForm addStudent={addStudent} />

      <div className="stats">
        <div>Total: {total}</div>
        <div>Passed: {passed}</div>
        <div>Avg Score: {avg}</div>
      </div>

      <StudentTable students={students} updateScore={updateScore} />
    </div>
  );
}

export default App;