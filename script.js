let students = [];

let studentForm = document.getElementById("studentForm");
let studentName = document.getElementById("studentName");
let studentCourse = document.getElementById("studentCourse");
let studentMarks = document.getElementById("studentMarks");
let studentTable = document.getElementById("studentTable");

function calculateGrade(marks) {
    if (marks >= 80) {
        return "A";
    } else if (marks >= 70) {
        return "B";
    } else if (marks >= 60) {
        return "C";
    } else if (marks >= 50) {
        return "D";
    } else {
        return "F";
    }
}

studentForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = studentName.value;
    let course = studentCourse.value;
    let marks = Number(studentMarks.value);

    let student = {
        name: name,
        course: course,
        marks: marks,
        grade: calculateGrade(marks)
    };

    students.push(student);

    studentForm.reset();

    displayStudents();
    updateStats();
});

function displayStudents() {
    let search = document.getElementById("searchInput").value.toLowerCase();

    studentTable.innerHTML = "";

    students.forEach(function(student, index) {
        if (student.name.toLowerCase().includes(search)) {
            studentTable.innerHTML += `
                <tr>
                    <td>${student.name}</td>
                    <td>${student.course}</td>
                    <td>${student.marks}</td>
                    <td>${student.grade}</td>
                    <td>
                        <button class="delete-btn" onclick="deleteStudent(${index})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        }
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
    updateStats();
}

function updateStats() {
    document.getElementById("totalStudents").textContent = students.length;

    let totalMarks = 0;
    let passed = 0;
    let failed = 0;

    students.forEach(function(student) {
        totalMarks += student.marks;

        if (student.marks >= 50) {
            passed++;
        } else {
            failed++;
        }
    });

    let average = students.length ? totalMarks / students.length : 0;

    document.getElementById("averageMarks").textContent = average.toFixed(1) + "%";
    document.getElementById("passedStudents").textContent = passed;
    document.getElementById("failedStudents").textContent = failed;
}

document.getElementById("searchInput").addEventListener("input", function() {
    displayStudents();
});