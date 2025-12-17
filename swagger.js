const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Football - Documentation Interactive',
      version: '1.0.0',
      description: `
        ## 📖 Description
        API REST complète pour gérer des joueurs de football et des équipes.
        
        ## 🔐 Authentification
        Cette API utilise JWT (JSON Web Token) pour l'authentification.
        
        ### Comment utiliser l'authentification :
        1. **Créez un compte** via \`POST /api/auth/register\`
        2. **Connectez-vous** via \`POST /api/auth/login\` pour obtenir votre token
        3. **Cliquez sur le bouton "Authorize" 🔒** en haut de cette page
        4. **Entrez votre token** dans le format : \`Bearer votre_token_ici\`
        5. Vous pouvez maintenant tester toutes les routes protégées !
        
        ## 📋 Fonctionnalités
        - ✅ CRUD complet pour les joueurs et équipes
        - ✅ Recherche et filtres avancés
        - ✅ Gestion des utilisateurs avec rôles (user/admin)
        - ✅ Relations entre joueurs et équipes
      `,
      contact: {
        name: 'Support API',
        email: 'support@api-football.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: '🔧 Serveur de développement'
      },
      {
        url: 'https://votre-api-production.com',
        description: '🚀 Serveur de production'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Entrez votre token JWT (obtenu via /api/auth/login)'
        }
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Message d\'erreur'
            },
            error: {
              type: 'string',
              example: 'Détails de l\'erreur'
            }
          }
        }
      }
    },
    tags: [
      {
        name: 'Authentification',
        description: '🔐 Inscription, connexion et déconnexion'
      },
      {
        name: 'Utilisateurs',
        description: '👤 Gestion des utilisateurs et profils'
      },
      {
        name: 'Équipes',
        description: '👥 Gestion des équipes de football'
      },
      {
        name: 'Joueurs',
        description: '⚽ Gestion des joueurs de football'
      }
    ]
  },
  apis: ['./routes/*.js']
};

const specs = swaggerJsdoc(options);

module.exports = { specs, swaggerUi };