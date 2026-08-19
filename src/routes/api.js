const express = require('express');
const apiRoutes = express.Router();
const epocasController = require('../controllers/epocasController');
const treinadoresController = require('../controllers/treinadoresController');
const epocasTreinadorController = require('../controllers/epocasTreinadorController');
const jogadoresController = require('../controllers/jogadoresController');
const homeController = require('../controllers/homeController');




apiRoutes.get('/epocas', epocasController.getEpocas);
apiRoutes.get('/trofeus', epocasController.getTrofeusTotais);
apiRoutes.get('/treinadores', treinadoresController.getTreinadores);
apiRoutes.get('/treinadores/:id', treinadoresController.getTreinador);
apiRoutes.get('/treinadores/:id/epocas', epocasTreinadorController.getEpocasTreinador);
apiRoutes.get('/treinadores/:id/epocas/:epoca_id', epocasTreinadorController.getEpocaTreinadorDetalhe);
apiRoutes.get('/jogadores', jogadoresController.getJogadores);
apiRoutes.get('/jogadores/:id', jogadoresController.getJogador);
apiRoutes.get('/home', homeController.getEstatisticasGlobais);

module.exports = apiRoutes;
