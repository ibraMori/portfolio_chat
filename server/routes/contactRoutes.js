import express from "express";
import { body, validationResult } from "express-validator";
import { db } from "../db.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/contact",
    [
        body("name").notEmpty().withMessage("Nom obligatoire"),
        body("email").isEmail().withMessage("Email invalide"),
        body("message").notEmpty().withMessage("Message obligatoire")
    ],
    (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, email, message } = req.body;

        db.run(
            "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)",
            [name, email, message],
            function (err) {
                if (err) return res.status(500).json({ message: "Erreur envoi message" });

                res.status(201).json({
                    id: this.lastID,
                    message: "Message envoyé"
                });
            }
        );
    }
);

router.get("/messages", authMiddleware, (req, res) => {
    db.all("SELECT * FROM messages ORDER BY createdAt DESC", [], (err, rows) => {
        if (err) return res.status(500).json({ message: "Erreur serveur" });

        res.json(rows);
    });
});

export default router;