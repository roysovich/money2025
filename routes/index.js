var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница доллара */
router.get('/dollar', function(req, res, next) {
    res.render('money', {
        title: "Dollar",
        picture: "images/dollar.jpg",
        desc: "Доллар США — главная мировая резервная валюта. Самая торгуемая и используемая в международных расчётах. Символ: $. Оказывает огромное влияние на глобальную экономику."
    });
});
/* Страница евро */
router.get('/euro', function(req, res, next) {
    res.render('money', {
        title: "Euro",
        picture: "images/euro.jpg",
        desc: "Евро — единая валюта 20 стран Евросоюза. Очень стабильна, вторая по резервам в мире. Символ: €. Считается одной из самых надёжных валют планеты."
    });
});
/* Страница рублей */
router.get('/rub', function(req, res, next) {
    res.render('money', {
        title: "RUB",
        picture: "images/rub.jpg",
        desc: "Рубли — национальная валюта России. Зависит от цен на нефть и газа. Часто подвержена колебаниям курса. Символ: ₽. Самая «восточная» из трёх валют."
    });
});

module.exports = router;
