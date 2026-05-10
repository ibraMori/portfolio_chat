import express from "express";
import { db } from "../db.js";

const router = express.Router();

router.get("/", (req, res) => {
    db.all("SELECT * FROM experiences", [], (err, rows) => {
        if (err) return res.status(500).json({ message: "Erreur serveur" });

        res.json(rows);
    });
});

export default router;