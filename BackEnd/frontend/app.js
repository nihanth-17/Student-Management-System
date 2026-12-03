const API_URL = "http://localhost:8080/api/students";

document.addEventListener("DOMContentLoaded", fetchStudents);

document.getElementById("student-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("student-id").value;
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    const studentData = { name, email, course };

    if (id) {
        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(studentData)
        });
    } else {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(studentData)
        });
    }

    resetForm();
    fetchStudents();
});

async function fetchStudents() {
    const response = await fetch(API_URL);
    const students = await response.json();

    const tbody = document.getElementById("student-table-body");
    tbody.innerHTML = "";

    students.forEach(student => {
        const row = `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>
                    <button class="btn-edit" onclick="editStudent(${student.id}, '${student.name}', '${student.email}', '${student.course}')">Edit</button>
                    <button class="btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function editStudent(id, name, email, course) {
    document.getElementById("student-id").value = id;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("course").value = course;

    document.getElementById("form-title").innerText = "Edit Student";
    document.getElementById("submit-btn").innerText = "Update Student";
    document.getElementById("cancel-btn").style.display = "inline-block";
}

async function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        fetchStudents();
    }
}

function resetForm() {
    document.getElementById("student-form").reset();
    document.getElementById("student-id").value = "";
    document.getElementById("form-title").innerText = "Add New Student";
    document.getElementById("submit-btn").innerText = "Save Student";
    document.getElementById("cancel-btn").style.display = "none";
}