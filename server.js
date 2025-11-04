const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');

dotenv.config();
const app = express();
app.use(cors());
// app.use(
//   cors({
//     origin: '*', // allow all origins
//     methods: ['GET', 'POST', 'PUT', 'DELETE'], // allowed methods
//     allowedHeaders: ['Content-Type', 'Authorization'], // allowed headers
//   })
// );

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
