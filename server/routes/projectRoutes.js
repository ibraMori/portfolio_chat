import express from "express";
import { body, validationResult } from "express-validator";
import { db } from "../db.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", (req, res) => {
    db.all("SELECT * FROM projects", [], (err, rows) => {
        if (err) return res.status(500).json({ message: "Erreur serveur" });

        const projects = rows.map(p => ({
            ...p,
            tags: p.tags ? p.tags.split(",") : []
        }));

        res.json(projects);
    });
});

router.get("/:id", (req, res) => {
    db.get("SELECT * FROM projects WHERE id = ?", [req.params.id], (err, project) => {
        if (err) return res.status(500).json({ message: "Erreur serveur" });
        if (!project) return res.status(404).json({ message: "Projet introuvable" });

        project.tags = project.tags ? project.tags.split(",") : [];

        res.json(project);
    });
});

router.post(
    "/",
    authMiddleware,
    [
        body("title").notEmpty().withMessage("Titre obligatoire"),
        body("description").notEmpty().withMessage("Description obligatoire")
    ],
    (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { title, description, impact, tags, github, live, color } = req.body;

        db.run(
            `INSERT INTO projects (title, description, impact, tags, github, live, color)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                title,
                description,
                impact || "",
                Array.isArray(tags) ? tags.join(",") : tags || "",
                github || "",
                live || "",
                color || ""
            ],
            function (err) {
                if (err) return res.status(500).json({ message: "Erreur création projet" });

                res.status(201).json({
                    id: this.lastID,
                    message: "Projet créé"
                });
            }
        );
    }
);

router.put(
    "/:id",
    authMiddleware,
    [
        body("title").notEmpty().withMessage("Titre obligatoire"),
        body("description").notEmpty().withMessage("Description obligatoire")
    ],
    (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { title, description, impact, tags, github, live, color } = req.body;

        db.run(
            `UPDATE projects
             SET title = ?, description = ?, impact = ?, tags = ?, github = ?, live = ?, color = ?
             WHERE id = ?`,
            [
                title,
                description,
                impact || "",
                Array.isArray(tags) ? tags.join(",") : tags || "",
                github || "",
                live || "",
                color || "",
                req.params.id
            ],
            function (err) {
                if (err) return res.status(500).json({ message: "Erreur modification projet" });

                if (this.changes === 0) {
                    return res.status(404).json({ message: "Projet introuvable" });
                }

                res.json({ message: "Projet modifié" });
            }
        );
    }
);

router.delete("/:id", authMiddleware, (req, res) => {
    db.run("DELETE FROM projects WHERE id = ?", [req.params.id], function (err) {
        if (err) return res.status(500).json({ message: "Erreur suppression projet" });

        if (this.changes === 0) {
            return res.status(404).json({ message: "Projet introuvable" });
        }

        res.json({ message: "Projet supprimé" });
    });
});

export default router;