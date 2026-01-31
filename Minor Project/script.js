// Load saved data
let students = JSON.parse(localStorage.getItem("students")) || [];
let attendanceRecords = JSON.parse(localStorage.getItem("attendanceRecords")) || {}; // {date: [{roll, status}]}

// Render student list
function renderStudents() {
  const tableBody = document.getElementById("studentList");
  tableBody.innerHTML = "";

  students.forEach((student, index) => {
    const row = `
      <tr>
        <td>${student.roll}</td>
        <td>${student.name}</td>
        <td><input type="radio" name="attendance-${index}" value="Present"></td>
        <td><input type="radio" name="attendance-${index}" value="Absent"></td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// Add new student
function addStudent() {
  const name = document.getElementById("studentName").value.trim();
  const roll = document.getElementById("rollNumber").value.trim();

  if (!name || !roll) return alert("Enter both name and roll number.");

  students.push({ name, roll });
  localStorage.setItem("students", JSON.stringify(students));
  renderStudents();
  document.getElementById("studentName").value = "";
  document.getElementById("rollNumber").value = "";
}

// Save attendance for selected date
function saveAttendance() {
  const date = document.getElementById("attendanceDate").value;
  if (!date) return alert("Please select a date!");

  let daily = [];
  students.forEach((student, i) => {
    const checked = document.querySelector(`input[name='attendance-${i}']:checked`);
    const status = checked ? checked.value : "Absent";
    daily.push({ roll: student.roll, name: student.name, status });
  });

  attendanceRecords[date] = daily;
  localStorage.setItem("attendanceRecords", JSON.stringify(attendanceRecords));
  alert("Attendance saved for " + date);
}

// Show report for last 7 days
function showWeeklyReport() {
  const reportDiv = document.getElementById("report");
  const today = new Date();
  const last7 = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().split("T")[0];
    last7.push(key);
  }

  let html = `<h3>Last 7 Days Attendance Summary</h3>`;
  html += `<table><tr><th>Date</th><th>Present</th><th>Absent</th></tr>`;

  last7.forEach(date => {
    const records = attendanceRecords[date] || [];
    const present = records.filter(r => r.status === "Present").length;
    const absent = records.filter(r => r.status === "Absent").length;
    html += `<tr><td>${date}</td><td>${present}</td><td>${absent}</td></tr>`;
  });

  html += `</table>`;
  reportDiv.innerHTML = html;
}

// Clear everything
function clearAll() {
  if (confirm("Delete all data?")) {
    students = [];
    attendanceRecords = {};
    localStorage.clear();
    renderStudents();
    document.getElementById("report").innerHTML = "";
  }
}

// Initial load
renderStudents();
