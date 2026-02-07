import pool from "../../Database/Connection.js";

// 1. GET - All Publications
export const getPublication = (req, res) => {
    pool.query('SELECT * FROM publications ORDER BY id DESC', (err, rows) => {
        if (err) {
            console.error("Query Error:", err);
            return res.status(500).json({ error: "Failed to fetch publications" });
        }
        res.status(200).send(rows);
    });
};

// 2. INSERT - Add New Publication
export const addPublication = (req, res) => {
    const { title, category, link, image, excerpt, author, journal, description } = req.body;

    // Placeholders use pannuvathal quotes prachana varaathu
    const sql = `INSERT INTO publications (title, category, link, image, excerpt, author, journal, description) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    // Values undefined-ah irunthaalum empty string-ah poga logic
    const params = [
        title || "", 
        category || "", 
        link || "", 
        image || "", 
        excerpt || "", 
        author || "", 
        journal || "", 
        description || ""
    ];

    pool.query(sql, params, (err, result) => {
        if (err) {
            console.error("SQL Error Message:", err.sqlMessage);
            return res.status(500).json({ error: err.sqlMessage });
        }
        res.status(201).json({ message: "Publication added successfully", id: result.insertId });
    });
};

// 3. UPDATE - Edit Existing Publication
export const updatePublication = (req, res) => {
    const { id } = req.params;
    const { title, category, link, image, excerpt, author, journal, description } = req.body;

    const sql = `UPDATE publications SET title=?, category=?, link=?, image=?, excerpt=?, author=?, journal=?, description=? 
                 WHERE id=?`;
    
    const params = [
        title || "", 
        category || "", 
        link || "", 
        image || "", 
        excerpt || "", 
        author || "", 
        journal || "", 
        description || "", 
        id
    ];

    pool.query(sql, params, (err, result) => {
        if (err) {
            console.error("Update Error:", err.sqlMessage);
            return res.status(500).json({ error: "Update failed" });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Publication not found" });
        }
        res.status(200).json({ message: "Updated successfully" });
    });
};

// 4. DELETE - Remove Publication
export const deletePublication = (req, res) => {
    const { id } = req.params;

    pool.query('DELETE FROM publications WHERE id = ?', [id], (err, result) => {
        if (err) {
            console.error("Delete Error:", err);
            return res.status(500).json({ error: "Delete failed" });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Publication not found" });
        }
        res.status(200).json({ message: "Deleted successfully" });
    });
};