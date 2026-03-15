import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const SECRET_KEY = process.env.SECRET_KEY;

export const verifyToken = (req, res, next) => {

  const token =
    req.cookies?.token ||
    (req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.split(" ")[1]
      : null);

  if (!token) {
    return res.status(401).json({
      message: "Anda belum login (token tidak ditemukan)"
    });
  }

  try {

    const decoded = jwt.verify(token, SECRET_KEY);

    req.user = decoded;

    next();

  } catch (error) {

    return res.status(403).json({
      message: "Token tidak valid atau telah kadaluarsa"
    });

  }

};