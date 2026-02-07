import pool from "../../Database/Connection.js";

//Get the records for focal areas
export const GetFocal =(req,res)=>{
  pool.getConnection((err,connection)=>{
    if (err) {
            console.error("Database connection failed:", err);
            return res.status(500).send("Database Error");
        }
    connection.query('SELECT * FROM focal_areas', (err, rows) => {
            connection.release();
            if (!err) {

               res.status(200).json(rows)
            } else {
                res.status(500).json({ error: "Query execution failed" });
                console.log(`Error: ${err}`);
            }
        });
  })
}

//Insert query
export const AddFocal = (req, res) => {
    // Frontend-lendhu vara data-va destruct panrom
    const { title, description, image, link, contentdesc, contentLast,shortDesc } = req.body;

    pool.getConnection((err, connection) => {
        if (err) {
            console.error("Database connection failed:", err);
            return res.status(500).send("Database Error");
        }

        // INSERT Query: id (Auto-increment) and content ignore panniduvom
        const query = `
            INSERT INTO focal_areas 
            (title, description, image, link, contentdesc, contentLast,shortDesc) 
            VALUES (?, ?, ?, ?, ?, ?,?)
        `;

        connection.query(query, [title, description, image, link, contentdesc, contentLast,shortDesc], (err, result) => {
            connection.release();
            
            if (!err) {
                res.status(201).json({ 
                    message: "Record added successfully!", 
                    insertedId: result.insertId,
                    status:200
                });
            } else {
                console.error(`Error: ${err}`);
                res.status(500).json({ error: "Query execution failed", status:false });
            }
        });
    });
    
};


//Delete query
export const DeleteFocal = (req, res) => {
    const id = req.params.id; // URL-il irunthu ID-ai edukkirom

    pool.getConnection((err, connection) => {
        if (err) {
            console.error("Database connection failed:", err);
            return res.status(500).send("Database Error");
        }

        // DELETE Query
        const query = 'DELETE FROM focal_areas WHERE id = ?';

        connection.query(query, [id], (err, result) => {
            connection.release();
            
            if (!err) {
                // Affect aana rows 0-aga irundhal, andha ID-il record illai endru artham
                if (result.affectedRows === 0) {
                    return res.status(404).json({ message: "Record not found" });
                }
                res.status(200).json({ message: "Record deleted successfully!",status:true });
            } else {
                console.error(`Error: ${err}`);
                res.status(500).json({ error: "Query execution failed" });
            }
        });
    });
};

//update focal
export const UpdateFocal = (req, res) => {
    // URL param-la irunthu id-ya edukirom (e.g., /update-focal/:id)
    const { id } = req.params;
    
    // Frontend-lendhu vara updated data-va destruct panrom
    const { title, description, image, link, contentdesc, contentLast,shortDesc } = req.body;

    pool.getConnection((err, connection) => {
        if (err) {
            console.error("Database connection failed:", err);
            return res.status(500).send("Database Error");
        }

        // UPDATE Query: Specific ID-ku mattum values-ah update panrom
        const query = `
            UPDATE focal_areas 
            SET title = ?, 
                description = ?, 
                image = ?, 
                link = ?, 
                contentdesc = ?, 
                contentLast = ? ,
                shortDesc=?
            WHERE id = ?
        `;

        const values = [title, description, image, link, contentdesc, contentLast,shortDesc, id];

        connection.query(query, values, (err, result) => {
            connection.release();
            
            if (!err) {
                // result.affectedRows vechu record update aachanum check pannalam
                if (result.affectedRows === 0) {
                    return res.status(404).json({ message: "Record not found", status: false });
                }

                res.status(200).json({ 
                    message: "Record updated successfully!", 
                    status: 200 
                });
            } else {
                console.error(`Error: ${err}`);
                res.status(500).json({ error: "Query execution failed", status: false });
            }
        });
    });
};

export const AddToExistingContent = (req, res) => {
    const { id } = req.params;
    const { content } = req.body; // Inga [{title: "...", desc: "..."}] varum

    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send("Database Error");

        const fetchQuery = `SELECT content FROM focal_areas WHERE id = ?`;
        
        connection.query(fetchQuery, [id], (err, results) => {
            if (err || results.length === 0) {
                connection.release();
                return res.status(404).json({ message: "Record not found" });
            }

            let existingContent = [];
            const rawData = results[0].content;

            if (rawData && rawData !== "null") {
                try {
                    existingContent = typeof rawData === 'string' ? JSON.parse(rawData) : rawData;
                    if (!Array.isArray(existingContent)) existingContent = [];
                } catch (e) { existingContent = []; }
            }

            // --- ID GENERATION LOGIC ---
            // Existing array-la irukkira highest ID-yai kandupidippom
            const lastId = existingContent.length > 0 
                ? Math.max(...existingContent.map(item => item.id || 0)) 
                : 0;

            // Pudhu points-kku auto-increment panni ID assign pannalaam
            const pointsWithId = (Array.isArray(content) ? content : [content]).map((item, index) => ({
                id: lastId + index + 1, // Auto-incrementing from last ID
                ...item
            }));

            const updatedContent = [...existingContent, ...pointsWithId];
            // ---------------------------

            const updateQuery = `UPDATE focal_areas SET content = ? WHERE id = ?`;
            
            connection.query(updateQuery, [JSON.stringify(updatedContent), id], (err) => {
                connection.release();
                if (!err) {
                    res.status(200).json({ message: "Added successfully", status: 200 });
                } else {
                    res.status(500).json({ error: "Update failed" });
                }
            });
        });
    });
};


//Delete keyarea
export const DeleteKeyArea = (req, res) => {
    const { id } = req.params; // Main Focal Area ID
    const { pointId } = req.body; // JSON array-kulla irukira specific point ID

    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send("Database Connection Error");

        // 1. First, antha specific record-oda content-ah fetch pannunga
        const fetchQuery = `SELECT content FROM focal_areas WHERE id = ?`;
        
        connection.query(fetchQuery, [id], (err, results) => {
            if (err || results.length === 0) {
                connection.release();
                return res.status(404).json({ message: "Record not found" });
            }

            let content = [];
            try {
                // MySQL-la irundhu vara data-va parse pannunga
                content = typeof results[0].content === 'string' 
                    ? JSON.parse(results[0].content) 
                    : (results[0].content || []);
            } catch (e) {
                content = [];
            }

            // 2. Antha specific pointId illatha pudhu array-va filter pannunga
            // Idhu thaan accurate-ah remove pannum
            const updatedContent = content.filter(item => item && item.id !== pointId);

            // 3. Thirumba database-la update pannunga
            const updateQuery = `UPDATE focal_areas SET content = ? WHERE id = ?`;
            
            connection.query(updateQuery, [JSON.stringify(updatedContent), id], (err) => {
                connection.release();
                if (!err) {
                    res.status(200).json({ 
                        status: 200, 
                        message: "Point deleted successfully",
                        updatedData: updatedContent 
                    });
                } else {
                    res.status(500).json({ error: "Failed to update database" });
                }
            });
        });
    });
};

//update the content inside data
export const UpdateKeyarea = (req, res) => {
    // 1. URL params-la irundhu vara 'id' Table-oda Row ID (Primary Key)
    const recordId = req.params.id; 
    
    // 2. Body-la vara 'content' enbadhu neenga update panna vendiya point object
    const { content } = req.body; 

    pool.getConnection((err, connection) => {
        if (err) return res.status(500).send("Database Error");

        // Step 1: First, Table-la irundhu antha specific Row-ah fetch pannunga
        connection.query(`SELECT content FROM focal_areas WHERE id = ?`, [recordId], (err, results) => {
            if (err || results.length === 0) {
                connection.release();
                return res.status(404).json({ message: "Main Record (ID: " + recordId + ") not found!" });
            }

            let existingData = [];
            try {
                const rawData = results[0].content;
                existingData = typeof rawData === 'string' ? JSON.parse(rawData) : (rawData || []);
            } catch (e) { existingData = []; }

            // Step 2: Intha array-kulla neenga anupura 'content.id' match aagudha nu loop panni paarunga
            let isUpdated = false;
            const finalContent = existingData
                .filter(item => item !== null) // null cleanup
                .map((item) => {
                    // Type mismatch thavirkka String conversion
                    if (item && String(item.id) === String(content.id)) {
                        isUpdated = true;
                        return { ...item, ...content }; // Match aana point-ai mattum update pannu
                    }
                    return item; // Matha points-ah apdiye vechiko
                });

            // Step 3: Oru velai Point ID mismatch aana inge therinjidum
            if (!isUpdated) {
                connection.release();
                return res.status(400).json({ 
                    message: "Point ID #" + content.id + " not found inside Record #" + recordId,
                    availablePointIds: existingData.map(i => i?.id)
                });
            }

            // Step 4: Final Update Query
            const updateQuery = `UPDATE focal_areas SET content = ? WHERE id = ?`;
            
            connection.query(updateQuery, [JSON.stringify(finalContent), recordId], (err) => {
                connection.release();
                if (!err) {
                    res.status(200).json({ status: 200, message: "Key Area Point Updated Successfully!" });
                } else {
                    res.status(500).json({ error: "Database Update Execution Failed" });
                }
            });
        });
    });
};