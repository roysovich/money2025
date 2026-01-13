var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница доллара*/
router.get('/dollar', function(req, res, next) {
    res.send("<h1>Страница Dollar</h1>")
});
/* Страница евро */
router.get('/euro', function(req, res, next) {
    res.send("<h1>Страница Euro</h1>")
});

/* Страница рубля */
router.get('/rub', function(req, res, next) {
    res.send("<h1>Страница RUB</h1>")
});
module.exports = router;
