import pool from "../../Database/Connection.js";


//get the data from the Line up table
export const getLineup=(req,res)=>{
    pool.getConnection((err,connection)=>{
        if(err){
            console.log("Database Error")
            res.status(500).send('Database error')
        }
        connection.query('Select * from lineup',(err,rows)=>{
            if(!err){
                res.status(200).send(rows)
            }else{
                res.status(500).json({ error: "Query execution failed" });
                console.log(`Error: ${err}`);
            }
        })
    })

}



// Update the data in the Lineup table based on id
export const updateLineup = (req, res) => {
    const { id, title, subtitle, code, brochureLink, registerLink, status } = req.body;

    // Check if ID is provided
    if (!id) {
        return res.status(400).json({ error: "ID is required to update a record" });
    }

    pool.getConnection((err, connection) => {
        if (err) {
            console.log("Database Error");
            return res.status(500).send('Database error');
        }

        // SQL Query string
        const sqlQuery = `
            UPDATE lineup 
            SET title = ?, 
                subtitle = ?, 
                code = ?, 
                brochureLink = ?, 
                registerLink = ?, 
                status = ? 
            WHERE id = ?`;

        const values = [title, subtitle, code, brochureLink, registerLink, status, id];

        connection.query(sqlQuery, values, (err, result) => {
            // Connection-ai thirumba pool-uku release panniduvom
            connection.release();

            if (!err) {
                if (result.affectedRows === 0) {
                    res.status(404).json({ message: "No record found with the given ID" });
                } else {
                    res.status(200).json({ message: "Lineup updated successfully" });
                }
            } else {
                res.status(500).json({ error: "Query execution failed" });
                console.log(`Error: ${err}`);
            }
        });
    });
};