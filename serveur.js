const express = require('express');
const os = require('os');
const app = express();
const port = 8080; // Le port sur lequel votre serveur écoutera

// Route d'exemple
app.get('/', (req, res) => {res.send('message')});

// Gestionnaire d'erreurs global
process.on('uncaughtException', (err) => {
  console.error(`Une erreur non capturée s'est produite : ${err.message}`);
  process.exit(1); // 1 signifie une sortie avec une erreur
});

// Démarrer le serveur
const server = app.listen(port, () => {
  //console.log(os.networkInterfaces());
  console.log(`Serveur est en écoute sur      
                ${os.networkInterfaces()['ens18'][0].address}:${port}`);
});