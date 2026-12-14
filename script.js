const form = document.querySelector('#studentForm');
const nameInput = document.querySelector('#studentName');
const studentList = document.querySelector('#studentList');
const emptyMessage = document.querySelector('#emptyMessage');

const savedStudents = JSON.parse(localStorage.getItem('attendanceStudents') || '[]');
const students = Array.isArray(savedStudents) ? savedStudents : [];

function saveStudents() {
  localStorage.setItem('attendanceStudents', JSON.stringify(students));
}

function updateTotals() {
  document.querySelector('#totalCount').textContent = students.length;
  document.querySelector('#presentCount').textContent = students.filter(student => student.status === 'Present').length;
  document.querySelector('#absentCount').textContent = students.filter(student => student.status === 'Absent').length;
}

function renderStudents() {
  studentList.replaceChildren();
  emptyMessage.hidden = students.length > 0;

  students.forEach((student, index) => {
    const row = document.createElement('tr');
    const nameCell = document.createElement('td');
    nameCell.textContent = student.name;

    const statusCell = document.createElement('td');
    const status = document.createElement('span');
    status.className = `status ${student.status.toLowerCase()}`;
    status.textContent = student.status;
    statusCell.append(status);

    const attendanceCell = document.createElement('td');
    const buttons = document.createElement('div');
    buttons.className = 'attendance-buttons';

    const presentButton = document.createElement('button');
    presentButton.type = 'button';
    presentButton.textContent = 'Present';
    presentButton.addEventListener('click', () => markAttendance(index, 'Present'));

    const absentButton = document.createElement('button');
    absentButton.type = 'button';
    absentButton.textContent = 'Absent';
    absentButton.addEventListener('click', () => markAttendance(index, 'Absent'));

    buttons.append(presentButton, absentButton);
    attendanceCell.append(buttons);

    const removeCell = document.createElement('td');
    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'remove-button';
    removeButton.textContent = 'Remove';
    removeButton.setAttribute('aria-label', `Remove ${student.name}`);
    removeButton.addEventListener('click', () => removeStudent(index));
    removeCell.append(removeButton);

    row.append(nameCell, statusCell, attendanceCell, removeCell);
    studentList.append(row);
  });

  updateTotals();
}

function markAttendance(index, status) {
  students[index].status = status;
  saveStudents();
  renderStudents();
}

function removeStudent(index) {
  students.splice(index, 1);
  saveStudents();
  renderStudents();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = nameInput.value.trim().replace(/\s+/g, ' ');

  if (name === '') return;

  students.push({ name, status: 'Not marked' });
  saveStudents();
  renderStudents();
  form.reset();
  nameInput.focus();
});

renderStudents();
