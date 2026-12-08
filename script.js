// TASK 1: LOAD DATA FROM LOCALSTORAGE

let students = JSON.parse(localStorage.getItem("students")) || [];


// TASK 2: CALCULATE GRADE

function getGrade(average) {
    if (average >= 80) {
        return "A+";
    } else if (average >= 70) {
        return "A";
    } else if (average >= 60) {
        return "A-";
    } else if (average >= 50) {
        return "B";
    } else if (average >= 40) {
        return "C";
    } else {
        return "F";
    }
}


// TASK 3: SAVE DATA TO LOCALSTORAGE

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}


// TASK 4: ADD A NEW STUDENT RESULT

function addStudent(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const id = document.getElementById("studentId").value.trim();

    const english = document.getElementById("english").value;
    const math = document.getElementById("math").value;
    const computer = document.getElementById("computer").value;

    const message = document.getElementById("message");

    if (name === "" || id === "" || english === "" || math === "" || computer === "") {
        message.textContent = "Please fill in all fields.";
        return;
    }

    const marks = [Number(english), Number(math), Number(computer)];

    if (marks.some(mark => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
        message.textContent = "Marks must be between 0 and 100.";
        return;
    }

    const existingStudent = students.find(
        student => student.id.toLowerCase() === id.toLowerCase()
    );

    if (existingStudent) {
        message.textContent = "This Student ID already exists.";
        return;
    }

    const total = marks.reduce((sum, mark) => sum + mark, 0);

    const average = total / marks.length;

    const grade = getGrade(average);

    const student = {
        name,
        id,
        marks,
        total,
        average,
        grade
    };

    students.push(student);

    saveData();

    document.getElementById("resultForm").reset();

    message.textContent = "Student result added successfully!";

    displayStudents();
}


// TASK 5: DISPLAY STUDENT RESULTS

function displayStudents() {
    const resultTable = document.getElementById("resultTable");

    resultTable.innerHTML = "";

    const searchText = document.getElementById("searchInput").value.toLowerCase();

    const selectedGrade = document.getElementById("gradeFilter").value;

    const filteredStudents = students.filter(student => {
        const matchesSearch =
            student.name.toLowerCase().includes(searchText) ||
            student.id.toLowerCase().includes(searchText);

        const matchesGrade =
            selectedGrade === "All" || student.grade === selectedGrade;

        return matchesSearch && matchesGrade;
    });

    filteredStudents.forEach(student => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const idCell = document.createElement("td");
        idCell.textContent = student.id;

        const totalCell = document.createElement("td");
        totalCell.textContent = student.total;

        const averageCell = document.createElement("td");
        averageCell.textContent = student.average.toFixed(2);

        const gradeCell = document.createElement("td");
        gradeCell.textContent = student.grade;

        const actionCell = document.createElement("td");

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteBtn);

        row.appendChild(nameCell);
        row.appendChild(idCell);
        row.appendChild(totalCell);
        row.appendChild(averageCell);
        row.appendChild(gradeCell);
        row.appendChild(actionCell);

        resultTable.appendChild(row);
    });

    const totalMarks = students.reduce(
        (sum, student) => sum + student.total, 0
    );

    const classAverage = students.length > 0
        ? totalMarks / (students.length * 3)
        : 0;

    document.getElementById("summary").textContent =
        `Total Students: ${students.length} | Class Average: ${classAverage.toFixed(2)}`;
}


// TASK 6: DELETE STUDENT RESULT

function deleteStudent(id) {
    const student = students.find(student => student.id === id);

    if (!student) {
        return;
    }

    const confirmDelete = confirm(`Delete result of ${student.name}?`);

    if (confirmDelete) {
        students = students.filter(student => student.id !== id);

        saveData();

        displayStudents();
    }
}


// TASK 7: EVENT HANDLING

document.getElementById("resultForm").addEventListener("submit", addStudent);

document.getElementById("searchInput").addEventListener("input", displayStudents);

document.getElementById("gradeFilter").addEventListener("change", displayStudents);


// TASK 8: INITIAL DISPLAY

displayStudents();