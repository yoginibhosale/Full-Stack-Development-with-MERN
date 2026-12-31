
// Student class
export class Student {

    constructor(name, roll, course, marks) {
        this.name = name;
        this.roll = roll;
        this.course = course;
        this.marks = marks;
    }

    // Arrow function
    getResult = () => {
        return this.marks >= 40 ? "Pass" : "Fail";
    }

    // Destructuring and template literals
    getDetails() {

        const { name, roll, course, marks } = this;

        return `
            <div class="student-card">
                <h3>${name}</h3>
                <p>Roll Number: ${roll}</p>
                <p>Course: ${course}</p>
                <p>Marks: ${marks}</p>
                <p>Result: ${this.getResult()}</p>
            </div>
        `;
    }
}

// Arrow function to calculate average marks
export const calculateAverage = (students) => {

    const total = students.reduce(
        (sum, student) => sum + student.marks, 0
    );

    return students.length
        ? (total / students.length).toFixed(2)
        : 0;
};

// Promise demonstration
export const fetchStudents = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            const sampleStudents = [
                new Student("Rahul", 101, "JavaScript", 85),
                new Student("Priya", 102, "Python", 92),
                new Student("Amit", 103, "Java", 35)
            ];

            resolve(sampleStudents);

        }, 1000);

    });
};
