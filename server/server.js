const express = require('express');
const cors = require('cors');

const fs = require('fs');
const path = require('path');

const app = express();
let dataset = require('./dataset.js'); // Assuming it's an array of items
const { urlencoded } = require('body-parser');

app.use(cors());
app.use(express.json()); // Parse JSON request body



// GET all items
app.get('/api/items', (req, res) => {
  res.json(dataset);
});

// GET item by ID
app.get('/api/items/:id', (req, res) => {
  const itemId = parseInt(req.params.id, 10);
  const item = dataset.find(item => item.id === itemId);
  item ? res.json(item) : res.status(404).json({ message: 'Item not found' });
});

          // POST - Add new item
app.post('/api/items', (req, res) => {
  const newItem = req.body;
  newItem.id = dataset.length ? dataset[dataset.length - 1].id + 1 : 1;
  dataset.push(newItem);
  //write the data into the dataset using the fs modile
  const dataToWrite = `module.exports = ${JSON.stringify(dataset, null, 2)};`;
  fs.writeFileSync(path.join(__dirname, 'dataset.js'), dataToWrite);

  res.status(201).json(newItem);
});

        // PUT - Update item by ID
app.put('/api/items/:id', (req, res) => {
  const itemId = parseInt(req.params.id, 10);
  const itemIndex = dataset.findIndex(item => item.id === itemId);
  if (itemIndex !== -1) {
    dataset[itemIndex] = { ...dataset[itemIndex], ...req.body };
    // update into the dataset file
    const dataToWrite = `module.exports = ${JSON.stringify(dataset, null, 2)};`;
    fs.writeFileSync(path.join(__dirname, 'dataset.js'), dataToWrite);

    res.json(dataset[itemIndex]);

  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

        // DELETE - Remove item by ID
app.delete('/api/items/:id', (req, res) => {
  const itemId = parseInt(req.params.id, 10);
  const newDataset = dataset.filter(item => item.id !== itemId);
  if (newDataset.length === dataset.length) {
    res.status(404).json({ message: 'Item not found' });
  } else {
    dataset = newDataset;
    res.json({ message: 'Item deleted successfully' });

    fs.writeFileSync(
    path.join(__dirname, 'dataset.js'),
    `module.exports = ${JSON.stringify(dataset, null, 2)};`
    );
  }
});

app.listen(5000, () => {
  console.log('Server is running at http://localhost:5000/api/items');
});

