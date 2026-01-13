const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


const cash = mongoose.model('Moneys', { name: String });

const euro = new cash({ name: 'euro' });

euro.save().then(() => console.log('Валюта сохранена!)'));
