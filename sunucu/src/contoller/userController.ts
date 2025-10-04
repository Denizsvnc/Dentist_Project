import { Request, Response } from "express";
import user from "../models/user";

export async function createUser(req: Request, res: Response) {
  try {
    const { name, email, password, role, username } = req.body;

    const newUser = new user({ name, email, password, role, username });
    await newUser.save();

    res.status(201).json({
      user: newUser,
      message: "Kullanıcı başarıyla oluşturuldu",
      success: true,
    });
  } catch (error) {
    console.error("Kullanıcı oluşturma hatası:", error);
    res
      .status(500)
      .json({ message: "Kullanıcı oluşturulamadı", success: false });
  }
}

export async function getAllUsers(req: Request, res: Response) {
  try {
    const users = await user.find();
    res.status(200).json({ users, count: users.length });
  } catch (error) {
    console.error("Kullanıcıları getirme hatası:", error);
    res.status(500).json({ message: "Kullanıcılar getirilemedi" });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { username, password } = req.body;

    const existingUser = await user.findOne({ username });
    if (!existingUser || existingUser.password !== password) {
      return res.status(401).json({
        message: "Geçersiz kullanıcı adı veya şifre",
        isSuccess: false,
      });
    }

    res
      .status(200)
      .json({ message: "Giriş başarılı", user: existingUser, isSuccess: true });
  } catch (error) {
    console.error("Giriş hatası:", error);
    res.status(500).json({ message: "Giriş yapılamadı", isSuccess: false });
  }
}
