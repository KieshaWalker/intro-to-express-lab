const morgan = require('morgan');
const validator = require('validator');

  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

    const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];


// Import Express
const express = require('express')
const app = express()
app.use(morgan('dev'))
// Define routes here


app.get('/greetings/:name', (req, res) => {
  res.send(`Hello ${req.params.name}!`)
})

app.get('/roll/:number', (req, res) => {
  if (req.params.number < 1 || req.params.number > 6 || !validator.isInt(req.params.number)) {
    res.status(400).send('Invalid roll number')
  } else {
    res.send(`You rolled a ${req.params.number}!`)
  }
})

app.get('/collectibles/:index' , (req,res) => {
if (req.params.index < 0 || req.params.index >= collectibles.length || !validator.isInt(req.params.index)) {
    res.status(400).send('This item is not yet in stock! Check back Soon!')
  } else {
    res.send(`so you want the ${collectibles[req.params.index].name} for $${collectibles[req.params.index].price}?`)
  }
})

app.get('/hello/:name/:age', (req, res) => {
    res.send(`Hello there, ${req.params.name}! I hear you are ${req.params.age} years old!`);
});

// query paraments are avaible in the servers req.query object
// crate a route /shoes that filters the list of shoes based on query paramentsrs.
// min price max price type and no parameters is the full list of shoes

app.get('/shoes', (req, res) => {
  const { min, max, type } = req.query;
  let filteredShoes = shoes;

  if (min) {
    filteredShoes = filteredShoes.filter(shoe => shoe.price >= min);
  }

  if (max) {
    filteredShoes = filteredShoes.filter(shoe => shoe.price <= max);
  }

  if (type) {
    filteredShoes = filteredShoes.filter(shoe => shoe.type === type);
  }

  res.json(filteredShoes);
});

// Listen for requests on port 3000
app.listen(3000, () => {
  console.log('Listening on port 3000')
})



