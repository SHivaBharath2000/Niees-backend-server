import pool from "../../Database/Connection.js";
import jwt from "jsonwebtoken";

export const getAccount = (req, res) => {
  const { email, password } = req.body;

  pool.getConnection((err, connection) => {
    if (err) {
      console.log("Database Error");
      return res.status(500).send("Database error");
    }

    const query = "SELECT * FROM account WHERE email = ? AND password = ?";
    connection.query(query, [email, password], (err, rows) => {
      connection.release();

      if (err) {
        console.log(`Error: ${err}`);
        return res.status(500).json({ error: "Query execution failed" });
      }

      if (rows.length > 0) {
        // ✅ User found → generate JWT
        const token = jwt.sign(
          { email,password },                // payload
          process.env.JWT_SECRET,   // secret key (store in .env)
          { expiresIn: "1h" }       // token expiry
        );

        return res.status(200).json({ success: true, token });
      } else {
        return res.status(200).json({ success: false });
      }
    });
  });
};


export const addAccount = (req, res) => {
  const { email, password } = req.body;

  pool.getConnection((err, connection) => {
    if (err) {
      console.log("Database Error");
      return res.status(500).send("Database error");
    }

    const query = "INSERT INTO account (email, password) VALUES (?, ?)";
    connection.query(query, [email, password], (err, result) => {
      connection.release();

      if (err) {
        console.log(`Error: ${err}`);
        return res.status(500).json({ error: "Insert failed" });
      }

      return res.status(201).json({ success: true, id: result.insertId });
    });
  });
};


export const updateAccount = (req, res) => {
  const { email, password } = req.body;

  pool.getConnection((err, connection) => {
    if (err) {
      console.log("Database Error");
      return res.status(500).send("Database error");
    }

    const query = "UPDATE account SET password = ? WHERE email = ?";
    connection.query(query, [password, email], (err, result) => {
      connection.release();

      if (err) {
        console.log(`Error: ${err}`);
        return res.status(500).json({ error: "Update failed" });
      }

      if (result.affectedRows > 0) {
        return res.status(200).json({ success: true });
      } else {
        return res.status(404).json({ success: false, message: "Account not found" });
      }
    });
  });
};


export const deleteAccount = (req, res) => {
  const { email } = req.body; // 👈 client request la email expect pannunga

  pool.getConnection((err, connection) => {
    if (err) {
      console.log("Database Error");
      return res.status(500).send("Database error");
    }

    const query = "DELETE FROM account WHERE email = ?";
    connection.query(query, [email], (err, result) => {
      connection.release();

      if (err) {
        console.log(`Error: ${err}`);
        return res.status(500).json({ error: "Delete failed" });
      }

      if (result.affectedRows > 0) {
        return res.status(200).json({ success: true, message: "Account deleted successfully" });
      } else {
        return res.status(404).json({ success: false, message: "Account not found" });
      }
    });
  });
};

