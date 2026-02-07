import pool from "../../Database/Connection.js";

// 1. GET - Moththa images-aiyum edukka
export const GetGallery = (req, res) => {
    pool.getConnection((err, connection) => {
        if (err) {
            console.log("Database Error");
            return res.status(500).send('Database error');
        }
        connection.query('SELECT * FROM gallery_images', (err, rows) => {
            connection.release();
            if (!err) {
                res.status(200).send(rows);
            } else {
                res.status(500).json({ error: "Query execution failed" });
                console.log(`Error: ${err}`);
            }
        });
    });
};

// 2. INSERT - Pudhu image-ai sethukka
export const AddGallery = (req, res) => {
    const { src } = req.body; // Front-end-ilirundhu vara Base64 string

    if (!src) {
        return res.status(400).json({ error: "Image source is required" });
    }

    pool.getConnection((err, connection) => {
        if (err) {
            console.log("Database Error");
            return res.status(500).send('Database error');
        }

        const query = 'INSERT INTO gallery_images (src) VALUES (?)';
        connection.query(query, [src], (err, result) => {
            connection.release();
            if (!err) {
                res.status(200).json({ 
                    status: 200, 
                    message: "Image added to gallery successfully!",
                    id: result.insertId 
                });
            } else {
                res.status(500).json({ error: "Insert execution failed" });
                console.log(`Error: ${err}`);
            }
        });
    });
};

// 3. UPDATE - Specific image-ai update seiya
export const UpdateGallery = (req, res) => {
    const { id } = req.params;
    const { src } = req.body;

    pool.getConnection((err, connection) => {
        if (err) {
            console.log("Database Error");
            return res.status(500).send('Database error');
        }

        const query = 'UPDATE gallery_images SET src = ? WHERE id = ?';
        connection.query(query, [src, id], (err, result) => {
            connection.release();
            if (!err) {
                if (result.affectedRows === 0) {
                    return res.status(404).json({ message: "Image ID not found" });
                }
                res.status(200).json({ status: 200, message: "Gallery image updated successfully!" });
            } else {
                res.status(500).json({ error: "Update execution failed" });
                console.log(`Error: ${err}`);
            }
        });
    });
};

// 4. DELETE - Specific image-ai neekka
export const DeleteGallery = (req, res) => {
    const { id } = req.params;

    pool.getConnection((err, connection) => {
        if (err) {
            console.log("Database Error");
            return res.status(500).send('Database error');
        }

        const query = 'DELETE FROM gallery_images WHERE id = ?';
        connection.query(query, [id], (err, result) => {
            connection.release();
            if (!err) {
                if (result.affectedRows === 0) {
                    return res.status(404).json({ message: "Image ID not found" });
                }
                res.status(200).json({ status: 200, message: "Image deleted successfully!" });
            } else {
                res.status(500).json({ error: "Delete execution failed" });
                console.log(`Error: ${err}`);
            }
        });
    });
};