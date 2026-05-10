import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { body, validationResult } from "express-validator";
import { db } from "../db.js";

const router = express.Router();

router.post(
    "/login",
    [
        body("email").isEmail().withMessage("Email invalide"),
        body("password").notEmpty().withMessage("Mot de passe obligatoire")
    ],
    (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;

        db.get("SELECT * FROM admins WHERE email = ?", [email], async (err, admin) => {
            if (err) return res.status(500).json({ message: "Erreur serveur" });

            if (!admin) {
                return res.status(401).json({ message: "Identifiants invalides" });
            }

            const validPassword = await bcrypt.compare(password, admin.password);

            if (!validPassword) {
                return res.status(401).json({ message: "Identifiants invalides" });
            }

            const token = jwt.sign(
                { id: admin.id, email: admin.email },
                process.env.JWT_SECRET,
                { expiresIn: "2h" }
            );

            res.json({ token });
        });
    }
);

export default router;