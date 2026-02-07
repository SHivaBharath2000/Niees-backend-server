import pool from "../../Database/Connection.js";

// Get the data from the About table
export const getAbout = (req, res) => {
    pool.getConnection((err, connection) => {
        if (err) {
            console.log("Database Error");
            return res.status(500).send('Database error');
        }
        connection.query('SELECT * FROM about', (err, rows) => {
            connection.release(); // Connection-ah release panna marakatheenga
            if (!err) {
                res.status(200).send(rows);
            } else {
                res.status(500).json({ error: "Query execution failed" });
                console.log(`Error: ${err}`);
            }
        });
    });
};

// Update query for About table
export const updateAbout = (req, res) => {
    const { id, niees, vision, mission } = req.body;

    if (!id) {
        return res.status(400).json({ error: "ID is required to update about section" });
    }

    pool.getConnection((err, connection) => {
        if (err) {
            console.error("Database connection failed:", err);
            return res.status(500).send("Database Error");
        }

        // Table columns: niees, vision, mission
        const query = `
            UPDATE about 
            SET niees = ?, 
                vision = ?, 
                mission = ? 
            WHERE id = ?
        `;

        const values = [niees, vision, mission, id];

        connection.query(query, values, (err, result) => {
            connection.release(); // Release connection back to pool

            if (err) {
                console.error("SQL Error:", err.sqlMessage);
                return res.status(500).json({ error: err.sqlMessage });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "No record found with this ID" });
            }

            res.status(200).json({ message: "About section updated successfully" });
        });
    });
};