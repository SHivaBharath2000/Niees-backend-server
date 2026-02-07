import pool from "../../Database/Connection.js";

// Get the data from contactus table
export const GetContacts = (req, res) => {
    pool.getConnection((err, connection) => {
        if (err) {
            console.error("Database connection failed:", err);
            return res.status(500).send("Database Error");
        }
        connection.query("SELECT * FROM contactus", (err, rows) => {
            connection.release();
            if (!err) {
                res.status(200).json(rows);
            } else {
                console.error("Error executing query:", err);
                res.status(500).json({ error: "Query execution failed" });
            }
        });
    });
};


export const UpdateContact = (req, res) => {
    let { id, email, phone_no, address, instagram, twitter, linkedin, youtube, logo, year_data } = req.body;

    // Validation: ID illama update panna mudiyathu
    if (!id) {
        return res.status(400).json({ error: "Contact ID is required" });
    }

    // Logo validation: Empty object-ah vantha empty string-ah mathikuvom
    // Neenga LONGTEXT use pannurathaala Base64 string-ah sariya handle pannum
    const finalLogo = (logo && typeof logo === 'string') ? logo : "";

    pool.getConnection((err, connection) => {
        if (err) {
            console.error("Database connection failed:", err);
            return res.status(500).json({ error: "Database connection error" });
        }

        // FIXED QUERY: Comma issues varaama clean-ah align pannirukan
        const query = `
            UPDATE contactus 
            SET email = ?, 
                phone_no = ?, 
                address = ?, 
                instagram = ?, 
                twitter = ?, 
                linkedin = ?, 
                youtube = ?, 
                logo = ?,
                year_data = ?
            WHERE id = 1
        `;

        const values = [
            email, 
            phone_no, 
            address, 
            instagram, 
            twitter, 
            linkedin, 
            youtube, 
            finalLogo, 
            year_data, 
            id
        ];

        connection.query(query, values, (err, result) => {
            // Connection-ah release panna marakakoodathu
            connection.release();

            if (err) {
                console.error("SQL Error Details:", err.sqlMessage);
                return res.status(500).json({ error: err.sqlMessage });
            }
            
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "No record found with this ID" });
            }

            res.status(200).json({ message: "Updated successfully" });
        });
    });
};