
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

import express from 'express';
import dotenv from 'dotenv';
import colors from 'colors';
import morgan from 'morgan';
import connectDB from './config/db.js';
import authRoutes from "./routes/authRoute.js";
import cors from 'cors';
import categoryRoutes from './routes/categoryRoutes.js';
import productRoutes from './routes/productRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'))




app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/category', categoryRoutes);
app.use('/api/v1/product', productRoutes);



// app.get('/*', function (req, res) {
//     res.sendFile(path.join(__dirname, './client/build/index.html'));
// });

app.use(express.static(path.join(__dirname, './client/build')));

app.get('/*splat', (req, res) => {
  res.sendFile(path.resolve(__dirname, './client/build/index.html'));
});




const PORT = process.env.PORT || 8080;


app.listen(PORT, ()=>{
    console.log(`server running on ${PORT}`.bgCyan.white);
});


