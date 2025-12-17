const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Team = require('./team');

const Player = sequelize.define('Player', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  firstName: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  lastName: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  dateOfBirth: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  nationality: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  position: {
    type: DataTypes.ENUM('Gardien', 'Défenseur', 'Milieu', 'Attaquant'),
    allowNull: false
  },
  jerseyNumber: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 99
    }
  },
  height: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: true
  },
  weight: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  marketValue: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true
  },
  preferredFoot: {
    type: DataTypes.ENUM('Gauche', 'Droit', 'Les deux'),
    allowNull: true
  },
  photo: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  teamId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'Teams',
      key: 'id'
    }
  }
}, {
  timestamps: true
});

Player.belongsTo(Team, { foreignKey: 'teamId', as: 'team' });
Team.hasMany(Player, { foreignKey: 'teamId', as: 'players' });

module.exports = Player;