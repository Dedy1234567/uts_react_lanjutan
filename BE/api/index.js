import express from "express";
import pool from "./db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";
import { verifyToken } from "./middleware/auth.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET_KEY = process.env.SECRET_KEY;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

/* =========================
   REGISTER
========================= */

app.post("/register", async (req, res) => {

  try {

    const { gmail, username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      "INSERT INTO users (gmail, username, password) VALUES ($1,$2,$3) RETURNING id,gmail,username",
      [gmail, username, hashedPassword]
    );

    res.json({
      message: "Register berhasil",
      user: result.rows[0]
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

/* =========================
   LOGIN
========================= */

app.post("/login", async (req, res) => {

  try {

    const { username, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE username=$1",
      [username]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "User tidak ditemukan"
      });
    }

    const user = result.rows[0];

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({
        message: "Password salah"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username
      },
      SECRET_KEY,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      maxAge: 24 * 60 * 60 * 1000
    });

    res.json({
      message: "Login berhasil",
      token
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

/* =========================
   LOGOUT
========================= */

app.post("/logout", (req, res) => {

  res.clearCookie("token");

  res.json({
    message: "Logout berhasil"
  });

});

/* =========================
   GET ALL MAHASISWA
========================= */

app.get("/mahasiswa", verifyToken, async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT * FROM mhs_tb ORDER BY id ASC"
    );

    const data = result.rows.map((mhs) => ({
      ...mhs,
      status: mhs.isactive ? "Active" : "Inactive"
    }));

    res.json(data);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

/* =========================
   TAMBAH MAHASISWA
========================= */

app.post("/mahasiswa", verifyToken, async (req, res) => {

  try {

    const { name, nim, jurusan, ipk } = req.body;

    const result = await pool.query(
      "INSERT INTO mhs_tb (name,nim,jurusan,ipk,isactive) VALUES ($1,$2,$3,$4,true) RETURNING *",
      [name, nim, jurusan, ipk]
    );

    res.json({
      message: "Mahasiswa berhasil ditambahkan",
      data: result.rows[0]
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

/* =========================
   UPDATE MAHASISWA
========================= */

app.put("/mahasiswa/:id", verifyToken, async (req, res) => {

  try {

    const { id } = req.params;
    const { name, nim, jurusan, ipk } = req.body;

    await pool.query(
      "UPDATE mhs_tb SET name=$1, nim=$2, jurusan=$3, ipk=$4 WHERE id=$5",
      [name, nim, jurusan, ipk, id]
    );

    res.json({
      message: "Mahasiswa berhasil diupdate"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

/* =========================
   DELETE MAHASISWA
========================= */

app.delete("/mahasiswa/:id", verifyToken, async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(
      "DELETE FROM mhs_tb WHERE id=$1",
      [id]
    );

    res.json({
      message: "Mahasiswa berhasil dihapus"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

/* =========================
   UPDATE STATUS ACTIVE
========================= */

app.patch("/mahasiswa/status/:id", verifyToken, async (req, res) => {

  try {

    const { id } = req.params;
    const { isactive } = req.body;

    await pool.query(
      "UPDATE mhs_tb SET isactive=$1 WHERE id=$2",
      [isactive, id]
    );

    res.json({
      message: "Status mahasiswa berhasil diubah"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

app.listen(PORT, () => {
  console.log(`Server sedang jalan di http://localhost: ${PORT}`);
});