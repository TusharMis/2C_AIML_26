
const EventEmitter = require('events');
const readline = require('readline');

const emitter = new EventEmitter();

let present = 0;
let absent = 0;

// Present Event
emitter.on('studentPresent', (name, roll, subject) => {
    present++;
    console.log("\nStudent Present:", name, roll, subject);
});

// Absent Event
emitter.on('studentAbsent', (name, roll, subject) => {
    absent++;
    console.log("\nStudent Absent:", name, roll, subject);
});

// Summary Event
emitter.on('attendanceSummary', () => {
    console.log("\nTotal Present:", present);
    console.log("Total Absent:", absent);
});

// Input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter Name, Roll No, Subject and Status (P/A): ", (input) => {

    const [name, roll, subject, status] = input.split(' ');

    if (status.toUpperCase() === 'P') {
        emitter.emit('studentPresent', name, roll, subject);
    } else if (status.toUpperCase() === 'A') {
        emitter.emit('studentAbsent', name, roll, subject);
    } else {
        console.log("Invalid Attendance Status!");
    }

    emitter.emit('attendanceSummary');
    rl.close();
});
