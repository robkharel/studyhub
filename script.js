const courseInput = document.getElementById("courseInput");
const assignmentInput = document.getElementById("assignmentInput");
const dueDateInput = document.getElementById("dueDateInput");
const gradeInput = document.getElementById("gradeInput");
const addBtn = document.getElementById("addBtn");
const recordsDiv = document.getElementById("records");
const deadlinesDiv = document.getElementById("deadlines");

let records = JSON.parse(localStorage.getItem("studyhubRecords")) || [];

addBtn.addEventListener("click", addRecord);

function addRecord() {
    const course = courseInput.value.trim();
    const assignment = assignmentInput.value.trim();
    const dueDate = dueDateInput.value;
    const grade = Number(gradeInput.value);

    if (course === "" || assignment === "" || dueDate === "" || gradeInput.value === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (grade < 0 || grade > 100) {
        alert("Grade must be between 0 and 100.");
        return;
    }

    const record = {
        id: Date.now(),
        course,
        assignment,
        dueDate,
        grade
    };

    records.unshift(record);
    saveRecords();
    renderRecords();

    courseInput.value = "";
    assignmentInput.value = "";
    dueDateInput.value = "";
    gradeInput.value = "";
}

function deleteRecord(id) {
    records = records.filter(record => record.id !== id);
    saveRecords();
    renderRecords();
}

function saveRecords() {
    localStorage.setItem("studyhubRecords", JSON.stringify(records));
}

function renderRecords() {
    recordsDiv.innerHTML = "";

    records.forEach(record => {
        const card = document.createElement("div");
        card.className = "record-card";

        card.innerHTML = `
            <div>
                <h3>${record.assignment}</h3>
                <p>${record.course}</p>
                <p>Due: ${record.dueDate}</p>
            </div>

            <span class="grade-badge">${record.grade}%</span>

            <button class="delete-btn" onclick="deleteRecord(${record.id})">
                Delete
            </button>
        `;

        recordsDiv.appendChild(card);
    });

    updateStats();
    renderDeadlines();
}

function updateStats() {
    const courses = [...new Set(records.map(record => record.course))];

    document.getElementById("courseCount").textContent = courses.length;
    document.getElementById("assignmentCount").textContent = records.length;

    if (records.length === 0) {
        document.getElementById("gpaDisplay").textContent = "0.00";
        return;
    }

    const gpaValues = records.map(record => convertToGPA(record.grade));
    const avgGPA = gpaValues.reduce((sum, gpa) => sum + gpa, 0) / gpaValues.length;

    document.getElementById("gpaDisplay").textContent = avgGPA.toFixed(2);
}

function convertToGPA(grade) {
    if (grade >= 93) return 4.0;
    if (grade >= 90) return 3.7;
    if (grade >= 87) return 3.3;
    if (grade >= 83) return 3.0;
    if (grade >= 80) return 2.7;
    if (grade >= 77) return 2.3;
    if (grade >= 73) return 2.0;
    if (grade >= 70) return 1.7;
    return 0.0;
}

function renderDeadlines() {
    deadlinesDiv.innerHTML = "";

    const sortedDeadlines = [...records]
        .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
        .slice(0, 5);

    if (sortedDeadlines.length === 0) {
        deadlinesDiv.innerHTML = `<p style="color:#94a3b8;">No upcoming deadlines yet.</p>`;
        return;
    }

    sortedDeadlines.forEach(record => {
        const card = document.createElement("div");
        card.className = "deadline-card";

        card.innerHTML = `
            <h4>${record.assignment}</h4>
            <p>${record.course}</p>
            <p>Due: ${record.dueDate}</p>
        `;

        deadlinesDiv.appendChild(card);
    });
}

renderRecords();