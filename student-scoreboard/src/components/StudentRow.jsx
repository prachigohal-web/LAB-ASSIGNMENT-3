import React from "react";

function StudentRow({ student, index, updateScore }) {
  const handleChange = (e) => {
    updateScore(index, Number(e.target.value));
  };

  return (
    <tr>
      <td>{student.name}</td>

      <td className="score">{student.score}</td>

      <td>
        <span className={student.score >= 40 ? "pass" : "fail"}>
          {student.score >= 40 ? "PASS" : "FAIL"}
        </span>
      </td>

      <td>
        <input
          type="number"
          value={student.score}
          onChange={handleChange}
        />
      </td>
    </tr>
  );
}

export default StudentRow;