const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


var Moneys = require('./models/money.js').Moneys



var moneys = new Moneys({
   title: "Euro",
   nick: "euro",

})
moneys.save();
