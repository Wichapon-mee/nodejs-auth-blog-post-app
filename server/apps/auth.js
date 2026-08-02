import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "../utils/db.js";

const authRouter = Router();

// 🐨 Todo: Exercise #1
// ให้สร้าง API เพื่อเอาไว้ Register ตัว User แล้วเก็บข้อมูลไว้ใน Database ตามตารางที่ออกแบบไว้
authRouter.post("/register", async (req, res) => {
    const user = {
        username: req.body.username,
        password: req.body.password,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
    }
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(req.body.password, salt);
    const collection = db.collection("users");
    await collection.insertOne(user);

    return res.json({
        message: "User registered successfully",
    });
});
// ให้สร้าง API เพื่อเอาไว้ Login ตัว User ตามตารางที่ออกแบบไว้
authRouter.post("/login", async (req, res) => {
    const user = await db.collection("users").findOne({ 
      username: req.body.username 
    });
    if (!user) {
        return res.status(404).json({
            message: "User not found",
        });
    }

    const isPasswordValid = await bcrypt.compare(req.body.password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid password",
        });
    }
    
    const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY);
    return res.json({
        message: "Login successful",
        token: token,
    });
});

export default authRouter;
