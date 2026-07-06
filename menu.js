import { displayStudent } from "./Data/add_student.js";
import addStudent from "./Data/add_student.js";
import { updateStudent } from "./Data/add_student.js";
import { deleteStudent } from "./Data/add_student.js";
import { searchStudent } from "./Data/add_student.js";
import { filterStudent } from "./Data/add_student.js";
import { sortStudent } from "./Data/add_student.js";
import { report } from "./Data/add_student.js";


import readline from "readline";

export const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function menu() {
    console.log("\n1. Display Students");
    console.log("2. Add Student");
    console.log("3. Update Student");
    console.log("4. Delete Student");
    console.log("5. Search Student");
    console.log("6. Filter Students");
    console.log("7. Sort Students");
    console.log("8. Report");
    console.log("9. Exit");

    rl.question("Choose option: ", (choice) => {
        if (choice === "1") displayStudent();
        else if (choice === "2") addStudent();
        else if (choice === "3") updateStudent();
        else if (choice === "4") deleteStudent();
        else if (choice === "5") searchStudent();
        else if (choice === "6") filterStudent();
        else if (choice === "7") sortStudent();
        else if (choice === "8") report();
        else {
            console.log("Good Bye!");
            rl.close();
        }
    });
}

export default menu;