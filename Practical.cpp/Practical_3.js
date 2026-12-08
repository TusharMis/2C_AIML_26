let file = require("fs");

// Create (Write)
file.writeFile('Secrets.txt', 'Password-1134', (err) => {
    if (!err)
        console.log("File Created");
    else
        console.log("Error");
});

// Update (Append)
file.appendFile('Secrets.txt', "Password-234", (err) => {
    if (err)
        console.log("Error in Append");
    else
        console.log("Data Update");
});

// Read
file.readFile('Secrets.txt', 'utf8', (err, data) => {
    if (err)
        console.log("Error in reading File");
    else
        console.log(data);
});

// Delete (after 4 seconds)
setTimeout(() => {
    file.unlink('Secrets.txt', (err) => {
        if (err)
            console.log("Error");
        else
            console.log("Delete File");
    });
}, 4000);