const express = require('express');
const cors = require('cors');
const mysql = require('mysql');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// -------------------------
// MySQL Connection
// -------------------------
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "book"
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        process.exit(1);
    } else {
        console.log("Database connected ✅");
    }
});

// -------------------------
// Register Endpoint (unchanged)
// -------------------------
app.post('/register', (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ success: false, message: "All fields required" });
    }
    const sql = "INSERT INTO user (username, email, password) VALUES (?, ?, ?)";
    db.query(sql, [username, email, password], (err, result) => {
        if (err) {
            console.error("Error registering user:", err);
            return res.status(500).json({ success: false, message: "Error registering user" });
        }
        res.json({ success: true, message: "User registered successfully" });
    });
});

// -------------------------
// Login Endpoint (unchanged)
// -------------------------
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ success: false, message: "All fields required" });
    }
    const sql = "SELECT * FROM user WHERE username = ? AND password = ?";
    db.query(sql, [username, password], (err, results) => {
        if (err) {
            console.error("Error logging in:", err);
            return res.status(500).json({ success: false, message: "Server error" });
        }
        if (results.length > 0) {
            res.json({
                success: true,
                message: "Login successful",
                user: { username: results[0].username, email: results[0].email }
            });
        } else {
            res.status(401).json({ success: false, message: "Invalid username or password" });
        }
    });
});

// -------------------------
// Multer Storage for Book Images
// -------------------------
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = 'uploads/';
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// -------------------------
// Sell Endpoint
// -------------------------
app.post('/sell', upload.single('image'), (req, res) => {
    const { title, description, category, condition, price, pages, publisher, isbn } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    if (!title || !description || !category || !condition || !price || !pages || !publisher || !isbn || !image) {
        return res.status(400).json({ success: false, message: 'Please fill all required fields including image' });
    }

    const sql = `
        INSERT INTO sell (title, description, category, \`condition\`, price, pages, publisher, isbn, image)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [title, description, category, condition, price, pages, publisher, isbn, image], (err, result) => {
        if (err) {
            console.error('Error inserting book:', err);
            return res.status(500).json({ success: false, message: 'Error inserting book', error: err });
        }
        res.json({ success: true, message: 'Book listed successfully', data: result });
    });
});
// -------------------------
// Messages Endpoints
// -------------------------

// Fetch all messages for a user (both sent and received)
app.get('/messages/:username', (req, res) => {
    const username = req.params.username;
    if (!username) return res.status(400).json({ success: false, message: "Username required" });

    const sql = `
        SELECT * FROM messages 
        WHERE from_username = ? OR to_username = ? 
        ORDER BY timestamp DESC
    `;
    db.query(sql, [username, username], (err, results) => {
        if (err) {
            console.error("Error fetching messages:", err);
            return res.status(500).json({ success: false, message: "Server error" });
        }
        res.json({ success: true, messages: results });
    });
});

// Send a new message or reply
app.post('/messages', (req, res) => {
    const { from_username, to_username, subject, message, direction } = req.body;
    if (!from_username || !to_username || !message || !direction) {
        return res.status(400).json({ success: false, message: "All required fields missing" });
    }

    const sql = `
        INSERT INTO messages (from_username, to_username, subject, message, timestamp, direction)
        VALUES (?, ?, ?, ?, NOW(), ?)
    `;
    db.query(sql, [from_username, to_username, subject || '', message, direction], (err, result) => {
        if (err) {
            console.error("Error inserting message:", err);
            return res.status(500).json({ success: false, message: "Error sending message" });
        }
        res.json({ success: true, message: "Message sent successfully", data: result });
    });
});


// -------------------------
// Test Endpoint
// -------------------------
app.get('/', (req, res) => {
    res.send("Backend running 🚀");
});

// -------------------------
// Start Server
// -------------------------
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
