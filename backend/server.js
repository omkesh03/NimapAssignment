const express = require('express');
const app = express();
const productRoutes = require('./routes/productRoutes');

app.use('/api', productRoutes);

app.listen(3000, () => {
  console.log('Backend running on http://localhost:3000');
});
app.use('/categories', categoryRoutes);
app.use('/api', productRoutes);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
