const fs = require("fs");

// Create and write to 'welcome.txt'
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) throw err;
  console.log("The file has been created and saved!");
});
// Read from 'welcome.txt' and log the content
fs.readFile('welcome.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});