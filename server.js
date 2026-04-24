const express = require("express");

const app = express();
const port = 3000;

const studentInfo = [
  { name: "Alice", age: 20, grade: "A" },
  { name: "Bob", age: 22, grade: "B" },
  { name: "Charlie", age: 22, grade: "C" },
];

app.get("/all-data", function (req, res) {
  res.json(studentInfo[0]);
});

app.get("/", function (req, res) {
  res.send("Hello, World! Welcome to Express.js!");
});

app.get("/about", (request, response) => {
  res.send("Hthis is about page!");
});

app.get("/contact", function (req, res) {
  res.send("this is contact page!");
});

app.listen(port, () => {
  console.log("Server is running");
});
