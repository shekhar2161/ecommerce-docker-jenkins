const express = require('express');
const cors = require('cors');
const products = require('./src/products');

const app = express();
app.use(cors());
app.use(express.json());

products.init();

app.get('/api/health', (req,res)=> res.json({status:'ok'}));

app.get('/api/products', (req,res)=>{
  res.json(products.list());
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Backend running on', PORT));
