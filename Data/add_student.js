import menu from "../menu.js";
import { rl } from "../menu.js"

let arr = [];

export default function addStudent() {
    console.log("\nAdd Student");

    rl.question("Enter your Id: ", (Id) => {
        rl.question("Enter your name: ", (Name) => {
            rl.question("Enter your age: ", (Age) => {
                rl.question("Enter your city: ", (City) => {
                    rl.question("Enter your marks: ", (Marks) => {

                        if (!Id || !Name || !Age || !City || !Marks) {
                            console.log("\nId, Name, Age, City, Marks cannot be empty!");
                            return menu();
                        }

                        if (isNaN(Age) || isNaN(Id) || isNaN(Marks)) {
                            console.log("\nAge, Id must be in number!");
                            return menu();
                        }

                        // arr.unshift({ Id, Name, Age, City, Marks });
                        arr.push({ Id, Name, Age, City, Marks });
                        console.log("\nStudent Added Successfully!");
                        console.log(arr);
                        menu();
                    });
                });
            });
        });
    });
}

// DISPLAY STUDENTS
export function displayStudent() {
    console.log("\nDisplay Student");
    if (arr.length === 0) {
        console.log("No students found");
        return menu();
    }

    console.log(arr);
    menu();
}
// 
// UPDATE STUDENT
export function updateStudent() {
    console.log("\nUpdate Student");

    if (arr.length === 0) {
        console.log("Array is empty");
        return menu();
    }

    rl.question("Enter Id to update: ", (id) => {
        const student = arr.find((s) => s.Id === id);

        if (!student) {
            console.log("\n Student not found");
            return menu();
        }

        console.log("\nShow current data");
        console.log("Id:", student.Id);
        console.log("Name:", student.Name);
        console.log("Age:", student.Age);
        console.log("City", student.City);
        console.log("Marks", student.Marks);

        rl.question("Enter new name: ", (Name) => {
            rl.question("Enter new age: ", (Age) => {
                rl.question("Enter new city: ", (City) => {
                    rl.question("Enter new marks: ", (Marks) => {

                        if (Name) student.Name = Name;
                        if (Age) student.Age = Age;
                        if (City) student.City = City;
                        if (Marks) student.Marks = Marks;

                        console.log("\nStudent updated seccessfully!");

                        menu();
                    });
                });
            });
        });
    });

}

// DELATE STUDENT
export function deleteStudent() {
    console.log("\nDelete Student");

    if (arr.length === 0) {
        console.log("Array is empty");
        return menu();
    }

    rl.question("Enter Id to delete: ", (Id) => {
        const index = arr.findIndex((s) => s.Id === Id);

        if (!Id) {
            console.log("\n Student not found");
            return menu();
        }

        console.log("\nCurrent student");
        console.log("Id:", arr[index].Id);
        console.log("Name:", arr[index].Name);
        console.log("Age:", arr[index].Age);
        console.log("City", arr[index].City);
        console.log("Marks", arr[index].Marks);

        rl.question("\nAre you sure to delete?: ", (answer) => {
            if (answer.toLowerCase() === "y") {
                arr = arr.filter((s) => s.Id != Id);
                console.log("\nStudent deleted successfully.");
            } else {
                console.log("\nDeletion cancelled.");
            }

            menu();
        });
    });
}

// SEARCH STUDENT
export function searchStudent() {
    console.log("\nSearch Student");

    if (arr.length === 0) {
        console.log("Array is empty");
        return menu();
    }

    rl.question("Enter Id to search: ", (Id) => {
        const student = arr.find((s) => s.Id === Id);

        if (!student) {
            console.log("\n Student not found");
            return menu();
        }

        console.log("\nStudent found");
        console.log("Id:", student.Id);
        console.log("Name:", student.Name);
        console.log("Age:", student.Age);
        console.log("City", student.City);
        console.log("Marks", student.Marks);
        menu();
    });
}

// FILTER STUDENT 
function filterMenu() {
    console.log("\n1. Top 10 students");
    console.log("2. Passed students");
    console.log("3. Failed");
    console.log("4. Back");
}

export function filterStudent() {
    if (arr.length === 0) {
        console.log("\nNo students found.");
        return menu();
    }

    filterMenu();

    rl.question("Choose option: ", (choice) => {
        let students = [];

        if (choice === "1") {
            students = arr.filter((s) => Number(s.Marks) >= 80);
            console.log("\nStudents with Marks >= 80");
        }
        else if (choice === "2") {
            students = arr.filter((s) => Number(s.Marks) >= 40);
            console.log("\nPassed Students");
        }
        else if (choice === "3") {
            students = arr.filter((s) => Number(s.Marks) < 40);
            console.log("\nFailed Students");
        }
        else if (choice === "4") {
            return menu();
        }
        else {
            console.log("\nInvalid option.");
            return filterStudent();
        }

        if (students.length === 0) {
            console.log("No students found.");
        } else {
            console.table(students);
        }

        filterStudent();
    });
}

// SORT STUDENT
function sortMenu() {
    console.log("\n1. Sort by Marks");
    console.log("2. Sort by Name");
    console.log("3. Back");
}

export function sortStudent() {
    if (arr.length === 0) {
        console.log("\nNo students found.");
        return menu();
    }

    sortMenu();

    rl.question("Choose option: ", (choice) => {
        if (choice === "1") {
            
            arr.sort((a, b) => Number(a.Marks) - Number(b.Marks));

            console.log("\nStudents sorted by Marks:");
            console.table(arr);
            return sortStudent();
        }
        else if (choice === "2") {
            
            arr.sort((a, b) => a.Name.localeCompare(b.Name));

            console.log("\nStudents sorted by Name:");
            console.table(arr);
            return sortStudent();
        }
        else if (choice === "3") {
            return menu();
        }
        else {
            console.log("\nInvalid option.");
            return sortStudent();
        }
    });
}

// REPORT
export function report() {
    console.log("\nStudent Report");

    if (arr.length === 0) {
        console.log("No students found.");
        return menu();
    }

    const totalStudents = arr.length;

    const totalMarks = arr.reduce(
        (sum, student) => sum + Number(student.Marks),
        0
    );

    const average = totalMarks / totalStudents;

    const highest = Math.max(
        ...arr.map((student) => Number(student.Marks))
    );

    const lowest = Math.min(
        ...arr.map((student) => Number(student.Marks))
    );

    const passed = arr.filter(
        (student) => Number(student.Marks) >= 40
    ).length;

    const failed = arr.filter(
        (student) => Number(student.Marks) < 40
    ).length;

    console.log("Total Students :", totalStudents);
    console.log("Total Marks    :", totalMarks);
    console.log("Average Marks  :", average.toFixed(2));
    console.log("Highest Marks  :", highest);
    console.log("Lowest Marks   :", lowest);
    console.log("Passed Students:", passed);
    console.log("Failed Students:", failed);

    menu();
}

