import pool from "../../Database/Connection.js";


//get the data from the news table
export const getNews=(req,res)=>{
    pool.getConnection((err,connection)=>{
        if(err){
            console.log("Database Error")
            res.status(500).send('Database error')
        }
        connection.query('Select * from news',(err,rows)=>{
            if(!err){
                res.status(200).send(rows)
            }else{
                res.status(500).json({ error: "Query execution failed" });
                console.log(`Error: ${err}`);
            }
        })
    })

}

//Add news
export const AddNews = (req, res) => {
    const { image, text, venue, extraImage } = req.body;

    const insertQuery = `INSERT INTO news (text, image, venue, extraImage) VALUES (?, ?, ?, ?)`;
    
    pool.query(insertQuery, [text, image, venue, extraImage], (err, result) => {
        if (err) {
            console.error("Insert Error:", err);
            return res.status(500).json({ error: "Failed to save news" });
        }
        res.status(200).json({ 
            status: 200, 
            message: "News with Base64 images saved successfully!",
            id: result.insertId 
        });
    });
};

// NEWS UPDATE
export const UpdateNews = (req, res) => {
    const { id } = req.params;
    const { text, image, venue, extraImage } = req.body;
    const query = `UPDATE news SET text = ?, image = ?, venue = ?, extraImage = ? WHERE id = ?`;
    
    pool.query(query, [text, image, venue, extraImage, id], (err, result) => {
        if (err) return res.status(500).json({ error: "Update failed" });
        res.status(200).json({ status: 200, message: "News updated successfully!" });
    });
};

// NEWS DELETE
export const DeleteNews = (req, res) => {
    const { id } = req.params;

    const query = `DELETE FROM news WHERE id = ?`;
    
    pool.query(query, [id], (err, result) => {
        if (err) return res.status(500).json({ error: "Delete failed" });
        res.status(200).json({ status: 200, message: "News deleted successfully!" });
    });
};