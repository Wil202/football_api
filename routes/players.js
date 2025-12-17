const express = require('express');
const router = express.Router();
const playerController = require('../controllers/playerController');
const { authMiddleware, adminMiddleware } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Joueurs
 *   description: Gestion des joueurs de football
 */

/**
 * @swagger
 * /api/players:
 *   get:
 *     summary: Récupérer tous les joueurs
 *     tags: [Joueurs]
 *     responses:
 *       200:
 *         description: Liste de tous les joueurs avec leurs équipes
 */
router.get('/', playerController.getAllPlayers);

/**
 * @swagger
 * /api/players/search:
 *   get:
 *     summary: Rechercher des joueurs par nom
 *     tags: [Joueurs]
 *     parameters:
 *       - in: query
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *         description: Nom ou prénom du joueur
 *         example: Mbappé
 *     responses:
 *       200:
 *         description: Liste des joueurs correspondants
 */
router.get('/search', playerController.searchPlayers);

/**
 * @swagger
 * /api/players/{id}:
 *   get:
 *     summary: Récupérer un joueur par ID
 *     tags: [Joueurs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du joueur
 *     responses:
 *       200:
 *         description: Détails du joueur
 *       404:
 *         description: Joueur non trouvé
 */
router.get('/:id', playerController.getPlayerById);

/**
 * @swagger
 * /api/players/position/{position}:
 *   get:
 *     summary: Récupérer les joueurs par position
 *     tags: [Joueurs]
 *     parameters:
 *       - in: path
 *         name: position
 *         required: true
 *         schema:
 *           type: string
 *           enum: [Gardien, Défenseur, Milieu, Attaquant]
 *         example: Attaquant
 *     responses:
 *       200:
 *         description: Liste des joueurs de cette position
 */
router.get('/position/:position', playerController.getPlayersByPosition);

/**
 * @swagger
 * /api/players/nationality/{nationality}:
 *   get:
 *     summary: Récupérer les joueurs par nationalité
 *     tags: [Joueurs]
 *     parameters:
 *       - in: path
 *         name: nationality
 *         required: true
 *         schema:
 *           type: string
 *         example: France
 *     responses:
 *       200:
 *         description: Liste des joueurs de cette nationalité
 */
router.get('/nationality/:nationality', playerController.getPlayersByNationality);

/**
 * @swagger
 * /api/players/team/{teamId}:
 *   get:
 *     summary: Récupérer les joueurs d'une équipe
 *     tags: [Joueurs]
 *     parameters:
 *       - in: path
 *         name: teamId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de l'équipe
 *     responses:
 *       200:
 *         description: Liste des joueurs de l'équipe
 */
router.get('/team/:teamId', playerController.getPlayersByTeam);

/**
 * @swagger
 * /api/players:
 *   post:
 *     summary: Créer un nouveau joueur (Admin)
 *     tags: [Joueurs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - dateOfBirth
 *               - nationality
 *               - position
 *               - jerseyNumber
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: Kylian
 *               lastName:
 *                 type: string
 *                 example: Mbappé
 *               dateOfBirth:
 *                 type: string
 *                 format: date
 *                 example: 1998-12-20
 *               nationality:
 *                 type: string
 *                 example: France
 *               position:
 *                 type: string
 *                 enum: [Gardien, Défenseur, Milieu, Attaquant]
 *                 example: Attaquant
 *               jerseyNumber:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 99
 *                 example: 7
 *               height:
 *                 type: number
 *                 format: float
 *                 example: 1.78
 *               weight:
 *                 type: integer
 *                 example: 73
 *               marketValue:
 *                 type: number
 *                 format: float
 *                 example: 180.00
 *               preferredFoot:
 *                 type: string
 *                 enum: [Gauche, Droit, Les deux]
 *                 example: Droit
 *               teamId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Joueur créé avec succès
 *       401:
 *         description: Non autorisé
 *       403:
 *         description: Droits admin requis
 */
router.post('/', authMiddleware, adminMiddleware, playerController.createPlayer);

/**
 * @swagger
 * /api/players/{id}:
 *   put:
 *     summary: Modifier un joueur (Admin)
 *     tags: [Joueurs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               jerseyNumber:
 *                 type: integer
 *                 example: 10
 *               marketValue:
 *                 type: number
 *                 example: 200.00
 *               teamId:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       200:
 *         description: Joueur mis à jour
 *       404:
 *         description: Joueur non trouvé
 */
router.put('/:id', authMiddleware, adminMiddleware, playerController.updatePlayer);

/**
 * @swagger
 * /api/players/{id}:
 *   delete:
 *     summary: Supprimer un joueur (Admin)
 *     tags: [Joueurs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Joueur supprimé avec succès
 *       404:
 *         description: Joueur non trouvé
 */
router.delete('/:id', authMiddleware, adminMiddleware, playerController.deletePlayer);

module.exports = router;