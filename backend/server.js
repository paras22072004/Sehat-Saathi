require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
// Correctly import Server from socket.io
const connectDB = require('./Config/db');
const userRoutes = require('./Routes/UserRoute.js');

const app = express();
const server = http.createServer(app);

connectDB();

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', userRoutes);




app.get('/', (req, res) => {
  res.send('Server is running ');
});

const PORT = process.env.PORT || 5003;
server.listen(PORT, () => console.log(`Server started on ${PORT}`));