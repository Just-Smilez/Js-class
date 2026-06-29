"use strict";

let students = [];

function getGrade(score) {
  if (score >= 70) return "A";
  if (score >= 60) return "B";
  if (score >= 50) return "C";
  return "Fail";
}

function addStudent() {
  let name = document.getElementById("name").value.trim();
  let score = document.getElementById("score").value.trim();
  let result = document.getElementById("result");
  let tableBody = document.getElementById("tableBody");

  score = Number(score);

  // Validation
  if (name === "" || score === "") {
    result.textContent = "⚠️ Please fill all fields";
    result.style.color = "red";
    return;
  }

  if (isNaN(score) || score < 0 || score > 100) {
    result.textContent = "⚠️ Enter a valid score (0–100)";
    result.style.color = "red";
    return;
  }

  // Create student object
  let student = {
    name: name,
    score: score,
    grade: getGrade(score)
  };

  students.push(student);

  // Clear inputs
  document.getElementById("name").value = "";
  document.getElementById("score").value = "";

  result.textContent = "✅ Student added successfully";
  result.style.color = "green";

  renderTable();
}

function renderTable() {
  let tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  students.forEach(function(student) {
    let row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.score}</td>
        <td>${student.grade}</td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}