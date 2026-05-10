import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { db } from "./db.js";

dotenv.config();

const adminEmail = process.env.ADMIN_EMAIL || "admin@email.com";
const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
const hashedPassword = await bcrypt.hash(adminPassword, 10);

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS admins (
                                              id INTEGER PRIMARY KEY AUTOINCREMENT,
                                              email TEXT UNIQUE NOT NULL,
                                              password TEXT NOT NULL
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS projects (
                                                id INTEGER PRIMARY KEY AUTOINCREMENT,
                                                title TEXT NOT NULL,
                                                description TEXT NOT NULL,
                                                impact TEXT,
                                                tags TEXT,
                                                github TEXT,
                                                live TEXT,
                                                color TEXT,
                                                category TEXT,
                                                image TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS skills (
                                              id INTEGER PRIMARY KEY AUTOINCREMENT,
                                              name TEXT NOT NULL,
                                              category TEXT,
                                              level INTEGER DEFAULT 80
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS experiences (
                                                   id INTEGER PRIMARY KEY AUTOINCREMENT,
                                                   title TEXT NOT NULL,
                                                   company TEXT,
                                                   period TEXT,
                                                   description TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS messages (
                                                id INTEGER PRIMARY KEY AUTOINCREMENT,
                                                name TEXT NOT NULL,
                                                email TEXT NOT NULL,
                                                message TEXT NOT NULL,
                                                createdAt TEXT DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(
        `INSERT OR IGNORE INTO admins (email, password) VALUES (?, ?)`,
        [adminEmail, hashedPassword]
    );

    db.run(`DELETE FROM projects`);
    db.run(`DELETE FROM skills`);
    db.run(`DELETE FROM experiences`);

    db.run(`
        INSERT INTO projects
        (title, description, impact, tags, github, live, color, category, image)
        VALUES
            (
                'WelcomeCanada',
                'Application Web ASP.NET WebForms destinée aux nouveaux arrivants au Canada. Elle permet la connexion, la consultation de guides, la recherche de logements et l’administration des utilisateurs et contenus.',
                'Projet structuré avec des patrons de conception comme State, Observer et Singleton afin d’améliorer l’organisation et la maintenabilité.',
                'ASP.NET,C#,SQL Server,WebForms,Design Patterns',
                'https://github.com/ibraMori/ProjetImplementationSysteme',
                'https://github.com/ibraMori/ProjetImplementationSysteme',
                'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
                'Web',
                'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop'
            )
    `);

    db.run(`
        INSERT INTO projects
        (title, description, impact, tags, github, live, color, category, image)
        VALUES
            (
                'LavalifeProject',
                'Application Web inspirée des plateformes de rencontres en ligne. Elle permet aux utilisateurs de créer un profil, explorer d’autres profils et interagir avec d’autres membres.',
                'Implémentation des fonctionnalités principales : inscription, authentification, gestion de profils, consultation de profils et messagerie.',
                'ASP.NET,C#,HTML,CSS,.NET Framework',
                'https://github.com/ibraMori/LavalifeProject',
                'https://github.com/ibraMori/LavalifeProject',
                'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
                'Web',
                'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop'
            )
    `);

    db.run(`
        INSERT INTO projects
        (title, description, impact, tags, github, live, color, category, image)
        VALUES
            (
                'GestionBug',
                'Application desktop Windows Forms pour la gestion de bugs. Le projet permet d’ajouter, afficher, trier, modifier et supprimer des bugs.',
                'Architecture multi-tiers utilisée pour séparer la couche interface, la logique métier et l’accès aux données.',
                'C#,Windows Forms,.NET Framework,Architecture multi-tiers',
                'https://github.com/ibraMori/finalProject',
                'https://github.com/ibraMori/finalProject',
                'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)',
                'Desktop',
                'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop'
            )
    `);

    db.run(`
        INSERT INTO projects
        (title, description, impact, tags, github, live, color, category, image)
        VALUES
            (
                'Portfolio Chat Temps Réel',
                'Portfolio React dynamique connecté à une API REST Express avec système de chat en temps réel via Socket.IO.',
                'Intégration d’une API REST, d’un système temps réel, de Docker et d’une base SQLite pour remplacer les données statiques.',
                'React,Vite,Node.js,Express,Socket.IO,Docker,SQLite',
                'https://github.com/ibraMori/portfolio_chat',
                'https://github.com/ibraMori/portfolio_chat',
                'linear-gradient(135deg, #22c55e 0%, #14b8a6 100%)',
                'Web',
                'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop'
            )
    `);

    db.run(`
        INSERT INTO skills (name, category, level)
        VALUES
            ('HTML', 'Frontend', 90),
            ('CSS', 'Frontend', 88),
            ('JavaScript', 'Frontend', 85),
            ('React', 'Frontend', 82),
            ('PHP', 'Backend', 75),
            ('C#', 'Programmation', 85),
            ('Python', 'Programmation', 75),
            ('Java', 'Programmation', 80),
            ('.NET Framework', 'Backend', 84),
            ('ASP.NET WebForms', 'Backend', 82),
            ('MySQL', 'Base de données', 82),
            ('SQL Server', 'Base de données', 78),
            ('Docker', 'DevOps', 70),
            ('Git / GitHub', 'Outils', 85)
    `);

    db.run(`
        INSERT INTO experiences (title, company, period, description)
        VALUES
        (
            'DEC - Programmation Informatique',
            'Collège LaSalle',
            '2021 - Présent',
            'Formation en programmation informatique avec projets académiques en Java, C#, ASP.NET, bases de données et développement Web.'
        )
    `);
});

console.log("Seed terminé.");