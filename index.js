require('dotenv').config({ path: '.env.local' });
const express = require('express');
const cors = require('cors');
const db = require('./config/database');
const { specs, swaggerUi } = require('./swagger'); // ← AJOUTEZ CETTE LIGNE

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ← AJOUTEZ SWAGGER ICI (AVANT LES ROUTES)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'API Football - Documentation'
}));

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const playerRoutes = require('./routes/players');
const teamRoutes = require('./routes/team');

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/teams', teamRoutes);

app.get('/', (req, res) => {
  res.json({ 
    message: '⚽ Bienvenue sur l\'API Football !',
    version: '1.0.0',
    documentation: 'http://localhost:5000/api-docs', // ← AJOUTEZ CETTE LIGNE
    endpoints: {
      auth: '/api/auth',
      users: '/api/users',
      players: '/api/players',
      teams: '/api/teams'
    }
  });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route non trouvée' });
});

app.listen(PORT, async () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📚 Documentation Swagger : http://localhost:${PORT}/api-docs`); // ← AJOUTEZ CETTE LIGNE
  
  try {
    await db.authenticate();
    console.log('✅ Connexion à la base de données réussie');
    await db.sync({ alter: true });
    console.log('✅ Modèles synchronisés');
  } catch (error) {
    console.error('❌ Erreur de connexion à la base de données:', error.message);
  }
});