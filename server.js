const express = require('express');
const cors = require('cors');
const path = require('path');
const imageEncryptRoutes = require('./routes/imageEncrypt');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/image', imageEncryptRoutes);

app.get('/', (req, res) => {
  res.send('PixelLock backend is running');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});