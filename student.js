let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

function displayStudents() {
    let table = document.getElementById("studentList");
    table.innerHTML = "";

    students.forEach(function(student, index) {
        let row = table.insertRow();

        row.insertCell(0).textContent = student.name;
        row.insertCell(1).textContent = student.roll;
        row.insertCell(2).textContent = student.branch;
        row.insertCell(3).textContent = student.marks;

        let actionCell = row.insertCell(4);

        let deleteButton = document.createElement("button");
        deleteButton.innerText = "Delete";

        deleteButton.onclick = function() {
            students.splice(index, 1);
            saveStudents();
            displayStudents();
        };

        actionCell.appendChild(deleteButton);

        let editButton = document.createElement("button");
        editButton.innerText = "Edit";

        editButton.onclick = function() {
            document.getElementById("name").value = student.name;
            document.getElementById("roll").value = student.roll;
            document.getElementById("branch").value = student.branch;
            document.getElementById("marks").value = student.marks;

            editIndex = index;
        };

        actionCell.appendChild(editButton);
    });

    document.getElementById("totalStudents").textContent = students.length;
}

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let branch = document.getElementById("branch").value;
    let marks = document.getElementById("marks").value;

    if (name === "" || roll === "" || branch === "" || marks === "") {
        alert("Please fill all details!");
        return;
    }

    let student = { name, roll, branch, marks };

    if (editIndex === -1) {
        students.push(student);
        alert("Student Added Successfully!");
    } else {
        students[editIndex] = student;
        editIndex = -1;
        alert("Student Updated Successfully!");
    }

    saveStudents();
    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("branch").value = "";
    document.getElementById("marks").value = "";
}

function searchStudent() {
    let searchValue = document.getElementById("search").value.toLowerCase();

    let rows = document.getElementById("studentList").rows;

    for (let i = 0; i < rows.length; i++) {
        let name = rows[i].cells[0].textContent.toLowerCase();
        let roll = rows[i].cells[1].textContent.toLowerCase();

        if (name.includes(searchValue) || roll.includes(searchValue)) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}

// Export Students to CSV
function exportStudents() {
    if (students.length === 0) {
        alert("No student details to export!");
        return;
    }

    let csv = "Name,Roll Number,Branch,Marks\n";

    students.forEach(function(student) {
        let values = [
            student.name,
            student.roll,
            student.branch,
            student.marks
        ];

        csv += values.map(function(value) {
            return '"' + String(value).replace(/"/g, '""') + '"';
        }).join(",") + "\n";
    });

    let file = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    let link = document.createElement("a");
    let url = URL.createObjectURL(file);

    link.href = url;
    link.download = "Student_Details.csv";
    link.click();

    URL.revokeObjectURL(url);

    alert("Student Details Exported Successfully!");
}

displayStudents();