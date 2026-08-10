const express = require("express");

const app = express();
const PORT = 3000;
app.use(express.json());
app.get("/", (req, res) => {
    res.send("Hello from my first DevOps application!");
});

app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

app.get("/hello/:name", (req, res) => {
    res.json({
        message: `Hello ${req.params.name}!`
    });
});

app.post("/add", (req, res) => {
    const { a, b } = req.body;

    res.json({
        result: a + b
    });
});

app.post("/subtract", (req, res) => {
    const { a, b } = req.body;

    res.json({
        result: a - b
    });
});

app.post("/multiply", (req, res) => {
    const { a, b } = req.body;

    res.json({
        result: a * b
    });
});

app.post("/divide", (req, res) => {
    const { a, b } = req.body;

    if (b === 0) {
        return res.status(400).json({
            error: "Cannot divide by zero"
        });
    }

    res.json({
        result: a / b
    });
});


module.exports = app;
