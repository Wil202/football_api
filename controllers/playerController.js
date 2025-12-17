const Player = require('../models/players');
const Team = require('../models/team');
const { Op } = require('sequelize');

exports.getAllPlayers = async (req, res) => {
  try {
    const players = await Player.findAll({
      include: [{
        model: Team,
        as: 'team',
        attributes: ['id', 'name', 'country', 'league']
      }]
    });
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des joueurs', error: error.message });
  }
};

exports.getPlayerById = async (req, res) => {
  try {
    const player = await Player.findByPk(req.params.id, {
      include: [{
        model: Team,
        as: 'team'
      }]
    });
    
    if (!player) {
      return res.status(404).json({ message: 'Joueur non trouvé' });
    }
    
    res.json(player);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération du joueur', error: error.message });
  }
};

exports.createPlayer = async (req, res) => {
  try {
    const player = await Player.create(req.body);
    const playerWithTeam = await Player.findByPk(player.id, {
      include: [{ model: Team, as: 'team' }]
    });
    res.status(201).json({ message: 'Joueur créé avec succès', player: playerWithTeam });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la création du joueur', error: error.message });
  }
};

exports.updatePlayer = async (req, res) => {
  try {
    const player = await Player.findByPk(req.params.id);
    
    if (!player) {
      return res.status(404).json({ message: 'Joueur non trouvé' });
    }
    
    await player.update(req.body);
    const updatedPlayer = await Player.findByPk(player.id, {
      include: [{ model: Team, as: 'team' }]
    });
    res.json({ message: 'Joueur mis à jour avec succès', player: updatedPlayer });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la mise à jour du joueur', error: error.message });
  }
};

exports.deletePlayer = async (req, res) => {
  try {
    const player = await Player.findByPk(req.params.id);
    
    if (!player) {
      return res.status(404).json({ message: 'Joueur non trouvé' });
    }
    
    await player.destroy();
    res.json({ message: 'Joueur supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la suppression du joueur', error: error.message });
  }
};

exports.getPlayersByPosition = async (req, res) => {
  try {
    const players = await Player.findAll({
      where: { position: req.params.position },
      include: [{ model: Team, as: 'team' }]
    });
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la recherche', error: error.message });
  }
};

exports.getPlayersByNationality = async (req, res) => {
  try {
    const players = await Player.findAll({
      where: { nationality: req.params.nationality },
      include: [{ model: Team, as: 'team' }]
    });
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la recherche', error: error.message });
  }
};

exports.getPlayersByTeam = async (req, res) => {
  try {
    const players = await Player.findAll({
      where: { teamId: req.params.teamId },
      include: [{ model: Team, as: 'team' }]
    });
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la recherche', error: error.message });
  }
};

exports.searchPlayers = async (req, res) => {
  try {
    const { name } = req.query;
    const players = await Player.findAll({
      where: {
        [Op.or]: [
          { firstName: { [Op.like]: `%${name}%` } },
          { lastName: { [Op.like]: `%${name}%` } }
        ]
      },
      include: [{ model: Team, as: 'team' }]
    });
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la recherche', error: error.message });
  }
};