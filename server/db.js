import sqlite3 from "sqlite3";

const dbFile = process.env.DB_FILE || "./server/database.sqlite";

sqlite3.verbose();

export const db = new sqlite3.Database(dbFile, (err) => {
    if (err) {
        console.error("Erreur SQLite :", err.message);
    } else {
        console.log("Base de données connectée :", dbFile);
    }
});