const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');
const { authMiddleware, adminMiddleware } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * /api/teams:
 *   get:
 *     summary: Récupérer toutes les équipes
 *     tags: [Équipes]
 *     responses:
 *       200:
 *         description: Liste de toutes les équipes
 */
router.get('/', teamController.getAllTeams);

/**
 * @swagger
 * /api/teams/{id}:
 *   get:
 *     summary: Récupérer une équipe par ID
 *     tags: [Équipes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Détails de l'équipe
 *       404:
 *         description: Équipe non trouvée
 */
router.get('/:id', teamController.getTeamById);

/**
 * @swagger
 * /api/teams/country/{country}:
 *   get:
 *     summary: Récupérer les équipes par pays
 *     tags: [Équipes]
 *     parameters:
 *       - in: path
 *         name: country
 *         required: true
 *         schema:
 *           type: string
 *         example: France
 *     responses:
 *       200:
 *         description: Liste des équipes du pays
 */
router.get('/country/:country', teamController.getTeamsByCountry);

/**
 * @swagger
 * /api/teams:
 *   post:
 *     summary: Créer une nouvelle équipe (Admin)
 *     tags: [Équipes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - country
 *               - city
 *             properties:
 *               name:
 *                 type: string
 *                 example: Paris Saint-Germain
 *               country:
 *                 type: string
 *                 example: France
 *               city:
 *                 type: string
 *                 example: Paris
 *               stadium:
 *                 type: string
 *                 example: Parc des Princes
 *               founded:
 *                 type: integer
 *                 example: 1970
 *               coach:
 *                 type: string
 *                 example: Luis Enrique
 *               league:
 *                 type: string
 *                 example: Ligue 1
 *     responses:
 *       201:
 *         description: Équipe créée avec succès
 *       401:
 *         description: Non autorisé
 *       403:
 *         description: Droits admin requis
 */
router.post('/', authMiddleware, adminMiddleware, teamController.createTeam);

/**
 * @swagger
 * /api/teams/{id}:
 *   put:
 *     summary: Modifier une équipe (Admin)
 *     tags: [Équipes]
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
 *               coach:
 *                 type: string
 *               league:
 *                 type: string
 *     responses:
 *       200:
 *         description: Équipe mise à jour
 *       404:
 *         description: Équipe non trouvée
 */
router.put('/:id', authMiddleware, adminMiddleware, teamController.updateTeam);

/**
 * @swagger
 * /api/teams/{id}:
 *   delete:
 *     summary: Supprimer une équipe (Admin)
 *     tags: [Équipes]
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
 *         description: Équipe supprimée
 *       404:
 *         description: Équipe non trouvée
 */
router.delete('/:id', authMiddleware, adminMiddleware, teamController.deleteTeam);

module.exports = router;