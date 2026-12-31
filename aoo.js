
import {
    Student,
    calculateAverage,
    fetchStudents
} from "./student.js";

let students = [];

// Display student records
const displayStudents = () => {

    const list = document.getElementById("studentList");

    list.innerHTML = students
        .map(student => student.getDetails())
        .join("");

    const average = calculateAverage(students);

    list.innerHTML += `
        <h3>Average Marks: ${average}</h3>
    `;
};

// Add student
document.getElementById("addBtn").addEventListener(
    "click", () => {

        const name = document.getElementById("name").value;
        const roll = Number(document.getElementById("roll").value);
        const course = document.getElementById("course").value;
        const marks = Number(document.getElementById("marks").value);

        if (!name.trim() || !course.trim() ||
            !Number.isInteger(roll) || roll <= 0 ||
            !Number.isFinite(marks) || marks < 0 || marks > 100) {

            alert("Please enter valid student details.");
            return;
        }

        const student = new Student(name, roll, course, marks);

        students.push(student);

        displayStudents();

        alert("Student Added Successfully!");

    }
);

// Async/Await demonstration
const loadData = async () => {

    try {

        document.getElementById("loadBtn").textContent =
            "Loading...";

        // Await the Promise
        students = await fetchStudents();

        displayStudents();

        alert("Sample Student Data Loaded!");

    } catch (error) {

        console.log("Error:", error);

    } finally {

        document.getElementById("loadBtn").textContent =
            "Load Sample Students";

    }
};

// Load sample data button
document.getElementById("loadBtn").addEventListener(
    "click", loadData
);
