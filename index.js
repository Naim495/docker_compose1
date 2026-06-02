const express = require("express");
// 1. Fixed the destructuring and naming to avoid duplicate identifier conflicts
const { Pool } = require("pg"); 

const app = express();
const PORT = process.env.PORT || 5000;

// Database connection 
const pool = new Pool({
    user: process.env.DB_USER || "postgres", // Best practice: keep env variables uppercase
    host: process.env.DB_HOST || "database",
    database: process.env.DB_NAME || "postgres",
    password: process.env.DB_PASS || "pasword",
    port: 5432,
});

app.get("/", (req, res) => {
    res.send("Hello from Express Backend!");
});

app.get("/db", async (req, res) => {
    try {
        // 2. Added the missing dot and used lowercase .query()
        const result = await pool.query("SELECT NOW()");
        res.json({ time: result.rows[0] });
    } catch (error) {
        console.error(error); // Good practice to log errors server-side
        res.status(500).send(error.message);
    } // 3. Fixed the closing bracket syntax error here
});

// 4. Added the missing server listener so your app actually runs
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});