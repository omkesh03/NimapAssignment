const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const categoryRoutes = require('./routes/category');
const productRoutes = require('./routes/product');
const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

app.use('/categories', categoryRoutes);
app.use('/products', productRoutes);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
