// Importing modules
const express = require("express");
const runRAG = require("./middleware/ragPipeline");

// Initializing Express
const app = express();
const PORT = 3000;

// Configuring middleware
app.use(express.json());
app.use(express.static("public"));

// Endpoint to handle user questions
app.post("/api/ask", (req, res) => {
    try {
        const { question } = req.body;
        const result = runRAG(question);

        // Sending the results to frontend
        res.json(result);

    } catch (error){
        console.error("Error processing question:", error);
        res.status(500).json({ error: "An error occurred while processing your questions." });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
