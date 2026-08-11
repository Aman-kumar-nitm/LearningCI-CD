const express = require("express");
const { S3Client, PutObjectCommand, GetObjectCommand } = require("@aws-sdk/client-s3");
const app = express();
const PORT = 3000;
app.use(express.json());

const s3 = new S3Client({ region: process.env.AWS_REGION }); 
const bucketName = process.env.S3_BUCKET_NAME;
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


// Save JSON data to S3
app.post("/s3-data", async (req, res) => {
    try {
        const command = new PutObjectCommand({
            Bucket: bucketName,
            Key: "data.json",
            Body: JSON.stringify(req.body),
            ContentType: "application/json"
        });

        await s3.send(command);

        res.json({
            message: "Data successfully saved to S3",
            data: req.body
        });

    } catch (error) {
        console.error("S3 upload error:", error);

        res.status(500).json({
            error: "Failed to save data to S3"
        });
    }
});


// Read JSON data from S3
app.get("/s3-data", async (req, res) => {
    try {
        const command = new GetObjectCommand({
            Bucket: bucketName,
            Key: "data.json"
        });

        const response = await s3.send(command);

        const body = await response.Body.transformToString();

        const data = JSON.parse(body);

        res.json(data);

    } catch (error) {
        console.error("S3 download error:", error);

        res.status(500).json({
            error: "Failed to read data from S3 this is updated"
        });
    }
});



module.exports = app;
