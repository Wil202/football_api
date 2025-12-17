const Team = require('../models/team');
const Player = require('../models/players');

exports.getAllTeams = async (req, res) => {
  try {
    const teams = await Team.findAll({
      include: [{
        model: Player,
        as: 'players',
        attributes: ['id', 'firstName', 'lastName', 'position', 'jerseyNumber']
      }]
    });
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des équipes', error: error.message });
  }
};

exports.getTeamById = async (req, res) => {
  try {
    const team = await Team.findByPk(req.params.id, {
      include: [{
        model: Player,
        as: 'players'
      }]
    });
    
    if (!team) {
      return res.status(404).json({ message: 'Équipe non trouvée' });
    }
    
    res.json(team);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération de l\'équipe', error: error.message });
  }
};

exports.createTeam = async (req, res) => {
  try {
    const team = await Team.create(req.body);
    res.status(201).json({ message: 'Équipe créée avec succès', team });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la création de l\'équipe', error: error.message });
  }
};

exports.updateTeam = async (req, res) => {
  try {
    const team = await Team.findByPk(req.params.id);
    
    if (!team) {
      return res.status(404).json({ message: 'Équipe non trouvée' });
    }
    
    await team.update(req.body);
    res.json({ message: 'Équipe mise à jour avec succès', team });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la mise à jour de l\'équipe', error: error.message });
  }
};

exports.deleteTeam = async (req, res) => {
  try {
    const team = await Team.findByPk(req.params.id);
    
    if (!team) {
      return res.status(404).json({ message: 'Équipe non trouvée' });
    }
    
    await team.destroy();
    res.json({ message: 'Équipe supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la suppression de l\'équipe', error: error.message });
  }
};

exports.getTeamsByCountry = async (req, res) => {
  try {
    const teams = await Team.findAll({
      where: { country: req.params.country },
      include: [{
        model: Player,
        as: 'players'
      }]
    });
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la recherche', error: error.message });
  }
};