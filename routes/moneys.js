var express = require('express');
var router = express.Router();
var Moneys = require('../models/money').Moneys;
var checkAuth = require("../middlewares/checkAuth.js");
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с moneys');
});
/* Страница валют */
router.get("/:nick", checkAuth, async function(req, res, next) {
   var moneys = await Moneys.find({nick: req.params.nick});
   console.log(moneys)
   if(!moneys.length) return next(new Error("Нет такой валюты у нас"))
       var money = moneys[0];
       res.render('money', {
           title: money.title,
           picture: money.avatar,
           desc: money.desc
       })
});
module.exports = router;