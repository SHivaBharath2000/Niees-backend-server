import pool from "../../Database/Connection.js";

/**
 * ============================================================
 * PARTNER LOGOS (Table: home_partners_logo)
 * ============================================================
 */

// GET - Fetch all partner logos
export const getLogo = (req, res) => {
    pool.getConnection((err, connection) => {
        if (err) {
            console.error("Database Connection Error:", err);
            return res.status(500).send('Database error');
        }
        connection.query('SELECT * FROM home_partners_logo', (err, rows) => {
            connection.release();
            if (!err) {
                res.status(200).send(rows);
            } else {
                console.error("Query Error:", err);
                res.status(500).json({ error: "Query execution failed" });
            }
        });
    });
};

// INSERT - Add a new partner logo
export const addLogo = (req, res) => {
    const { src, alt } = req.body;
    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send('Database error');

        const sqlQuery = "INSERT INTO home_partners_logo (src, alt) VALUES (?, ?)";
        connection.query(sqlQuery, [src, alt], (err, result) => {
            connection.release();
            if (!err) {
                res.status(201).json({ message: "Logo added successfully", id: result.insertId });
            } else {
                res.status(500).json({ error: "Insert failed" });
            }
        });
    });
};

// UPDATE - Update logo details by ID
export const updateLogo = (req, res) => {
    const { id, src, alt } = req.body;
    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send('Database error');

        const sqlQuery = "UPDATE home_partners_logo SET src = ?, alt = ? WHERE id = ?";
        connection.query(sqlQuery, [src, alt, id], (err, result) => {
            connection.release();
            if (!err) {
                res.status(200).json({ message: "Logo updated successfully" });
            } else {
                res.status(500).json({ error: "Update failed" });
            }
        });
    });
};

// DELETE - Remove a logo by ID
export const deleteLogo = (req, res) => {
    const { id } = req.body; 
    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send('Database error');

        connection.query("DELETE FROM home_partners_logo WHERE id = ?", [id], (err, result) => {
            connection.release();
            if (!err) {
                res.status(200).json({ message: "Logo deleted successfully" });
            } else {
                res.status(500).json({ error: "Delete failed" });
            }
        });
    });
};

/**
 * ============================================================
 * EVENT PHOTOS (Table: home_event_photos)
 * ============================================================
 */

// GET - Fetch all event photos
export const getPhotos = (req, res) => {
    pool.getConnection((err, connection) => {
        if (err) {
            console.error("Database Connection Error:", err);
            return res.status(500).send('Database error');
        }
        connection.query('SELECT * FROM home_event_photos', (err, rows) => {
            connection.release();
            if (!err) {
                res.status(200).send(rows);
            } else {
                res.status(500).json({ error: "Query execution failed" });
            }
        });
    });
};

// INSERT - Add a new event photo
export const addEventPhoto = (req, res) => {
    const { src } = req.body;
    if (!src) return res.status(400).json({ error: "Image source (src) is required" });

    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send('Database error');

        const sqlQuery = "INSERT INTO home_event_photos (src) VALUES (?)";
        connection.query(sqlQuery, [src], (err, result) => {
            connection.release();
            if (!err) {
                res.status(201).json({ message: "Photo added successfully", id: result.insertId });
            } else {
                res.status(500).json({ error: "Insert failed" });
            }
        });
    });
};

// UPDATE - Update event photo path
export const updateEventPhoto = (req, res) => {
    const { id, src } = req.body;
    if (!id || !src) return res.status(400).json({ error: "ID and src are required" });

    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send('Database error');

        const sqlQuery = "UPDATE home_event_photos SET src = ? WHERE id = ?";
        connection.query(sqlQuery, [src, id], (err, result) => {
            connection.release();
            if (!err) {
                res.status(200).json({ message: "Photo updated successfully" });
            } else {
                res.status(500).json({ error: "Update failed" });
            }
        });
    });
};

// DELETE - Remove event photo by ID (from Body)
export const deleteEventPhoto = (req, res) => {
    const { id } = req.body;
    if (!id) return res.status(400).json({ error: "ID is required in body to delete" });

    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send('Database error');

        const sqlQuery = "DELETE FROM home_event_photos WHERE id = ?";
        connection.query(sqlQuery, [id], (err, result) => {
            connection.release();
            if (!err) {
                if (result.affectedRows === 0) {
                    res.status(404).json({ message: "No photo found with this ID" });
                } else {
                    res.status(200).json({ message: "Photo deleted successfully" });
                }
            } else {
                res.status(500).json({ error: "Delete failed" });
            }
        });
    });
};

/**
 * ============================================================
 * THOUGHT LEADERS (Table: home_thought_leaders)
 * ============================================================
 */

// GET - Fetch all thought leaders
export const getLeaders = (req, res) => {
    pool.getConnection((err, connection) => {
        if (err) {
            console.error("Database Connection Error:", err);
            return res.status(500).send('Database error');
        }
        connection.query('SELECT * FROM home_thought_leaders', (err, rows) => {
            connection.release();
            if (!err) {
                res.status(200).send(rows);
            } else {
                res.status(500).json({ error: "Query execution failed" });
            }
        });
    });
};

// INSERT - Add a new thought leader
export const addLeader = (req, res) => {
    const { name, position, img } = req.body;
    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send('Database error');

        const sqlQuery = "INSERT INTO home_thought_leaders (name, position, img) VALUES (?, ?, ?)";
        connection.query(sqlQuery, [name, position, img], (err, result) => {
            connection.release();
            if (!err) {
                res.status(201).json({ message: "Leader added successfully", id: result.insertId });
            } else {
                res.status(500).json({ error: "Insert operation failed" });
            }
        });
    });
};

// UPDATE - Update leader details by ID
export const updateLeader = (req, res) => {
    const { id, name, position, img } = req.body;
    if (!id) return res.status(400).json({ error: "ID is required for update" });

    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send('Database error');

        const sqlQuery = "UPDATE home_thought_leaders SET name = ?, position = ?, img = ? WHERE id = ?";
        connection.query(sqlQuery, [name, position, img, id], (err, result) => {
            connection.release();
            if (!err) {
                if (result.affectedRows === 0) {
                    res.status(404).json({ message: "No leader found with the given ID" });
                } else {
                    res.status(200).json({ message: "Leader updated successfully" });
                }
            } else {
                res.status(500).json({ error: "Update operation failed" });
            }
        });
    });
};

// DELETE - Remove thought leader by ID (from Body)
export const deleteLeader = (req, res) => {
    const { id } = req.body;
    console.log(`This is leader id ${id}`)
    if (!id) return res.status(400).json({ error: "ID is required in body for delete" });

    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send('Database error');

        const sqlQuery = "DELETE FROM home_thought_leaders WHERE id = ?";
        connection.query(sqlQuery, [id], (err, result) => {
            connection.release();
            if (!err) {
                if (result.affectedRows === 0) {
                    res.status(404).json({ message: "No leader found with this ID" });
                } else {
                    res.status(200).json({ message: "Leader deleted successfully" });
                }
            } else {
                res.status(500).json({ error: "Delete operation failed" });
            }
        });
    });
};