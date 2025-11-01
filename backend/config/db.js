const admin = require('firebase-admin');
const serviceAccount = require('../walmart-sparkathon-demo-firebase-adminsdk-fbsvc-c464e1bac5.json'); // adjust path if your db.js is inside config/

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: 'https://walmart-sparkathon-demo.firebaseio.com'
});

const db = admin.firestore();
module.exports = db;
