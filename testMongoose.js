
const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');

const cashSchema = new mongoose.Schema({ 
  name: String 
});

cashSchema.methods.show = function () {
  console.log(`${this.name} — у нас прямо сейчас!`);
};

const Cash = mongoose.model('Moneys', cashSchema);

const euro = new Cash({ name: 'euro' });
euro.save().then(() => {
  console.log('Валюта сохранена!');
  euro.show();  
});