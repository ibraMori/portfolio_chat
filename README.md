# 🚀 Portfolio Professionnel & Communication Temps Réel

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React%20%2B%20Vite-blue" alt="Frontend"/>
  <img src="https://img.shields.io/badge/Backend-Express%20%2B%20Node.js-green" alt="Backend"/>
  <img src="https://img.shields.io/badge/Realtime-Socket.IO-black" alt="SocketIO"/>
  <img src="https://img.shields.io/badge/WebRTC-Video%20Conference-purple" alt="WebRTC"/>
  <img src="https://img.shields.io/badge/Database-SQLite-lightgrey" alt="SQLite"/>
  <img src="https://img.shields.io/badge/API-Swagger%20UI-brightgreen" alt="Swagger"/>
  <img src="https://img.shields.io/badge/Style-Tailwind%20CSS-38bdf8" alt="Tailwind"/>
  <img src="https://img.shields.io/badge/Docker-Enabled-2496ED" alt="Docker"/>
</p>

---

# 📌 Description

Portfolio professionnel moderne développé avec React, Node.js et Socket.IO.

Le projet combine :

- 🌐 Portfolio dynamique
- 💬 Chat temps réel
- 🎥 Vidéo conférence WebRTC
- 🎨 Tableau blanc collaboratif
- 🔐 API REST sécurisée avec JWT
- 📦 Docker
- 📄 Documentation Swagger

Le portfolio remplace les données statiques par une API REST professionnelle connectée à SQLite.

---

# 🌐 Liens

👉 GitHub Portfolio :  
https://github.com/ibraMori/portfolio_chat

👉 LinkedIn :  
https://www.linkedin.com/in/ibrahim-moriba-camara-b93a92258/

👉 GitHub WelcomeCanada :  
https://github.com/ibraMori/ProjetImplementationSysteme

👉 GitHub LavalifeProject :  
https://github.com/ibraMori/LavalifeProject

👉 GitHub GestionBug :  
https://github.com/ibraMori/finalProject

---

# ✨ Fonctionnalités

## 🌐 Portfolio

- Présentation professionnelle
- Compétences dynamiques via API
- Projets dynamiques via SQLite
- Responsive design
- Animations Framer Motion

## 💬 Chat Temps Réel

- Socket.IO
- Communication instantanée
- Rooms privées
- Dashboard administrateur
- Notifications Telegram

## 🎥 Vidéo Conférence WebRTC

- Audio/vidéo temps réel
- Communication P2P WebRTC
- WebRTC signaling avec Socket.IO
- Mute / unmute
- Activation / désactivation caméra
- Whiteboard collaboratif
- Chat intégré dans la réunion
- Gestion des connexions et déconnexions

## 🔐 API REST

- JWT Authentication
- CRUD projets
- Messages de contact
- SQLite
- Middleware erreurs
- Validation des données

## 📄 Documentation API

Swagger UI intégré :

```txt
http://localhost:3000/api/docs

🧱 Stack Technique
Frontend
React
Vite
Tailwind CSS
Framer Motion
React Router
Socket.IO Client
Backend
Node.js
Express
Socket.IO
SQLite
JWT
bcrypt
Swagger UI
Temps Réel
Socket.IO
WebRTC
STUN servers Google
DevOps
Docker
Docker Compose
📁 Structure du Projet
portfolio_chat/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── portfolio/
│   │   │   └── video/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── lib/
│
├── server/
│   ├── middleware/
│   ├── routes/
│   ├── database.sqlite
│   ├── seed.js
│   └── swagger.js
│
├── docker-compose.yml
├── package.json
└── README.md
⚙️ Installation
1. Cloner le projet
git clone https://github.com/ibraMori/portfolio_chat.git

cd portfolio_chat
2. Installer les dépendances
Racine
npm install
Frontend
cd client
npm install
cd ..
🔑 Variables d’environnement
Backend .env
PORT=3000

CLIENT_URL=http://localhost:5174

JWT_SECRET=super_secret_key

ADMIN_EMAIL=admin@email.com
ADMIN_PASSWORD=admin123

TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id
Frontend client/.env
VITE_API_URL=http://localhost:3000/api

VITE_CHAT_SERVER_URL=http://localhost:3000
🗄️ Base de données

Le projet utilise SQLite.

La base est créée automatiquement :

server/database.sqlite
🌱 Seed de la base de données

Créer les données initiales :

npm run seed
🐳 Docker
Lancer les containers
docker compose up --build
▶️ Accès Application
👤 Portfolio visiteur
http://localhost:5174
👨‍💼 Dashboard administrateur chat
http://localhost:5174/chat
⚙️ API REST
http://localhost:3000
📄 Swagger Documentation
http://localhost:3000/api/docs
🔑 Authentification Admin

Compte administrateur par défaut :

Email:
admin@email.com

Mot de passe:
admin123
📡 Endpoints API Principaux
Auth
POST /api/auth/login
Projects
GET    /api/projects
GET    /api/projects/:id
POST   /api/projects
PUT    /api/projects/:id
DELETE /api/projects/:id
Skills
GET /api/skills
Experiences
GET /api/experiences
Contact
POST /api/contact
GET  /api/messages
Video Conference
POST /api/video/rooms
GET  /api/video/rooms/:roomId
🎥 Architecture WebRTC

Le flux vidéo/audio utilise :

WebRTC P2P
Socket.IO signaling
ICE Candidates
STUN Google Servers

Architecture :

Navigateur A <--P2P--> Navigateur B
        \               /
         \ Socket.IO   /
          \ Signaling /
           \         /
             Server
🛡️ Sécurité
JWT Authentication
Variables d’environnement
Routes protégées
Middleware centralisé erreurs
bcrypt password hashing
📦 Déploiement
Frontend
Vercel
Backend
Render
Railway
VPS
👨‍💻 Auteur
Ibrahim Moriba Camara

Étudiant en programmation informatique
Collège LaSalle — Montréal

Liens

GitHub :
https://github.com/ibraMori

LinkedIn :
https://www.linkedin.com/in/ibrahim-moriba-camara-b93a92258/