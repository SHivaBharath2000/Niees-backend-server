import pool from "../../Database/Connection.js";

// 1. GET ALL TEAM MEMBERS
export const getTeam = (req, res) => {
    pool.getConnection((err, connection) => {
        if (err) {
            console.error("Database Connection Error:", err);
            return res.status(500).send('Database error');
        }
        connection.query('SELECT * FROM teammembers', (err, rows) => {
            connection.release(); // Always release the connection back to the pool
            if (!err) {
                res.status(200).send(rows);
            } else {
                console.error(`Query Error: ${err}`);
                res.status(500).json({ error: "Query execution failed" });
            }
        });
    });
};

// 2. INSERT NEW TEAM MEMBER
export const addTeamMember = (req, res) => {
    // FIX: Destructure ALL fields from req.body
    const { name, role, image, email, description } = req.body; 

    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send('Database connection error');

        // FIX: Added 5 placeholders (?) to match the 5 columns/values
        const sql = "INSERT INTO teammembers (name, role, image, email, description) VALUES (?, ?, ?, ?, ?)";
        const params = [name, role, image, email, description];

        connection.query(sql, params, (err, result) => {
            connection.release();
            if (!err) {
                res.status(201).json({ message: "Team member added successfully", id: result.insertId });
            } else {
                console.error(err);
                res.status(500).json({ error: "Failed to insert record" });
            }
        });
    });
};

// 3. UPDATE TEAM MEMBER
export const updateTeamMember = (req, res) => {
    const { id } = req.params;
    // FIX: Destructure email and description from req.body
    const { name, role, image, email, description } = req.body;

    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send('Database connection error');

        const sql = "UPDATE teammembers SET name = ?, role = ?, image = ?, email = ?, description = ? WHERE id = ?";
        const params = [name, role, image, email, description, id];

        connection.query(sql, params, (err, result) => {
            connection.release();
            if (!err) {
                if (result.affectedRows === 0) return res.status(404).json({ message: "Member not found" });
                res.status(200).json({ message: "Team member updated successfully" });
            } else {
                console.error(err);
                res.status(500).json({ error: "Failed to update record" });
            }
        });
    });
};

// 4. DELETE TEAM MEMBER
export const deleteTeamMember = (req, res) => {
    const { id } = req.params;

    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send('Database connection error');

        connection.query('DELETE FROM teammembers WHERE id = ?', [id], (err, result) => {
            connection.release();
            if (!err) {
                if (result.affectedRows === 0) return res.status(404).json({ message: "Member not found" });
                res.status(200).json({ message: "Team member deleted successfully" });
            } else {
                console.error(err);
                res.status(500).json({ error: "Failed to delete record" });
            }
        });
    });
};