import swaggerJSDoc from "swagger-jsdoc";

const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Portfolio Chat API",
            version: "1.0.0",
            description:
                "Documentation professionnelle de l'API REST du portfolio. Cette API gère les projets, compétences, expériences, messages de contact et authentification administrateur.",
        },
        servers: [
            {
                url: "http://localhost:3000",
                description: "Serveur local Docker",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
        tags: [
            { name: "Auth", description: "Authentification administrateur" },
            { name: "Projects", description: "Gestion des projets du portfolio" },
            { name: "Skills", description: "Compétences techniques" },
            { name: "Experiences", description: "Expériences et formations" },
            { name: "Contact", description: "Messages du formulaire de contact" },
            { name: "Video", description: "Salles de vidéo conférence WebRTC" },
        ],
        paths: {
            "/api/auth/login": {
                post: {
                    tags: ["Auth"],
                    summary: "Connexion administrateur",
                    description: "Retourne un token JWT si les identifiants sont valides.",
                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["email", "password"],
                                    properties: {
                                        email: {
                                            type: "string",
                                            example: "admin@email.com",
                                        },
                                        password: {
                                            type: "string",
                                            example: "admin123",
                                        },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        200: {
                            description: "Connexion réussie",
                        },
                        400: {
                            description: "Données invalides",
                        },
                        401: {
                            description: "Identifiants invalides",
                        },
                    },
                },
            },

            "/api/projects": {
                get: {
                    tags: ["Projects"],
                    summary: "Lister les projets",
                    description: "Retourne tous les projets du portfolio.",
                    responses: {
                        200: {
                            description: "Liste des projets",
                        },
                    },
                },
                post: {
                    tags: ["Projects"],
                    summary: "Créer un projet",
                    description: "Crée un nouveau projet. Route protégée par JWT.",
                    security: [{ bearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["title", "description"],
                                    properties: {
                                        title: { type: "string", example: "WelcomeCanada" },
                                        description: {
                                            type: "string",
                                            example: "Application Web ASP.NET pour nouveaux arrivants.",
                                        },
                                        impact: {
                                            type: "string",
                                            example: "Utilisation des patrons State, Observer et Singleton.",
                                        },
                                        tags: {
                                            type: "array",
                                            items: { type: "string" },
                                            example: ["ASP.NET", "C#", "SQL Server"],
                                        },
                                        github: {
                                            type: "string",
                                            example: "https://github.com/ibraMori/ProjetImplementationSysteme",
                                        },
                                        live: {
                                            type: "string",
                                            example: "https://github.com/ibraMori/ProjetImplementationSysteme",
                                        },
                                        color: {
                                            type: "string",
                                            example: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                                        },
                                        category: {
                                            type: "string",
                                            example: "Web",
                                        },
                                        image: {
                                            type: "string",
                                            example: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
                                        },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        201: {
                            description: "Projet créé",
                        },
                        401: {
                            description: "Token manquant",
                        },
                        403: {
                            description: "Token invalide",
                        },
                    },
                },
            },

            "/api/projects/{id}": {
                get: {
                    tags: ["Projects"],
                    summary: "Obtenir un projet spécifique",
                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: { type: "integer" },
                            example: 1,
                        },
                    ],
                    responses: {
                        200: {
                            description: "Projet trouvé",
                        },
                        404: {
                            description: "Projet introuvable",
                        },
                    },
                },
                put: {
                    tags: ["Projects"],
                    summary: "Modifier un projet",
                    description: "Modifie un projet existant. Route protégée par JWT.",
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: { type: "integer" },
                            example: 1,
                        },
                    ],
                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["title", "description"],
                                    properties: {
                                        title: { type: "string", example: "WelcomeCanada Updated" },
                                        description: { type: "string", example: "Description modifiée." },
                                        impact: { type: "string", example: "Projet amélioré." },
                                        tags: {
                                            type: "array",
                                            items: { type: "string" },
                                            example: ["React", "Node.js"],
                                        },
                                        github: { type: "string" },
                                        live: { type: "string" },
                                        color: { type: "string" },
                                        category: { type: "string", example: "Web" },
                                        image: { type: "string" },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        200: {
                            description: "Projet modifié",
                        },
                        404: {
                            description: "Projet introuvable",
                        },
                    },
                },
                delete: {
                    tags: ["Projects"],
                    summary: "Supprimer un projet",
                    description: "Supprime un projet. Route protégée par JWT.",
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: { type: "integer" },
                            example: 1,
                        },
                    ],
                    responses: {
                        200: {
                            description: "Projet supprimé",
                        },
                        404: {
                            description: "Projet introuvable",
                        },
                    },
                },
            },

            "/api/skills": {
                get: {
                    tags: ["Skills"],
                    summary: "Lister les compétences",
                    description: "Retourne les compétences techniques affichées dans le portfolio.",
                    responses: {
                        200: {
                            description: "Liste des compétences",
                        },
                    },
                },
            },

            "/api/experiences": {
                get: {
                    tags: ["Experiences"],
                    summary: "Lister les expériences",
                    description: "Retourne les expériences et formations.",
                    responses: {
                        200: {
                            description: "Liste des expériences",
                        },
                    },
                },
            },

            "/api/contact": {
                post: {
                    tags: ["Contact"],
                    summary: "Envoyer un message de contact",
                    description: "Reçoit et stocke un message du formulaire de contact.",
                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["name", "email", "message"],
                                    properties: {
                                        name: {
                                            type: "string",
                                            example: "Ibrahim Camara",
                                        },
                                        email: {
                                            type: "string",
                                            example: "test@email.com",
                                        },
                                        message: {
                                            type: "string",
                                            example: "Bonjour, je souhaite discuter d’un projet.",
                                        },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        201: {
                            description: "Message envoyé et sauvegardé",
                        },
                        400: {
                            description: "Validation échouée",
                        },
                    },
                },
            },

            "/api/messages": {
                get: {
                    tags: ["Contact"],
                    summary: "Lister les messages de contact",
                    description: "Retourne les messages reçus. Route protégée par JWT.",
                    security: [{ bearerAuth: [] }],
                    responses: {
                        200: {
                            description: "Liste des messages",
                        },
                        401: {
                            description: "Token manquant",
                        },
                        403: {
                            description: "Token invalide",
                        },
                    },
                },
            },

            "/api/video/rooms": {
                post: {
                    tags: ["Video"],
                    summary: "Créer une salle vidéo",
                    description: "Crée une salle de vidéo conférence WebRTC.",
                    responses: {
                        200: {
                            description: "Salle créée",
                        },
                    },
                },
            },

            "/api/video/rooms/{roomId}": {
                get: {
                    tags: ["Video"],
                    summary: "Vérifier si une salle vidéo existe",
                    parameters: [
                        {
                            name: "roomId",
                            in: "path",
                            required: true,
                            schema: { type: "string" },
                        },
                    ],
                    responses: {
                        200: {
                            description: "Résultat de vérification de la salle",
                        },
                    },
                },
            },
        },
    },
    apis: [],
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

export default swaggerSpec;