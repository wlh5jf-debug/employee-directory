import express from "express";
import employees from "./db/employees.js"; 

const app = express();

app.get("/", (req, res) => {
    res.send("Hello employees!");
});

app.get("/employees", (req, res) => {
    res.send(employees);
});

app.get("/employees/random", (req, res) => {
    const index = Math.floor(Math.random() * employees.length);
    const employee = employees[index];
    res.send(employee);
});  

app.get("/employees/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const employee = employees.find(employee => employee.id === id);

    if (!employee) return res.status(404).send("Employee not found.");

    res.send(employee);
});

export default app;


