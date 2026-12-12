
const express = require("express");
const path = require("path");
const db = require("./database");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve portfolio files
app.use(express.static(__dirname));

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Contact form
app.post("/api/contact", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all required fields."
            });
        }

        const sql = `
            INSERT INTO contacts (name, email, subject, message)
            VALUES (?, ?, ?, ?)
        `;

        await db.execute(sql, [
            name,
            email,
            subject || null,
            message
        ]);

        res.json({
            success: true,
            message: "Your message was sent successfully!"
        });

    } catch (error) {
        console.error("Contact form error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to send your message."
        });
    }
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Portfolio running at http://localhost:${PORT}`);
});
