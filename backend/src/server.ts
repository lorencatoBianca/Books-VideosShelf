import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './database/conection';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './docs/swagger';


dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

connectDB();

app.use(cors());
app.use(express.json());

import booksRoutes from './routes/booksRoutes';

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/docs.json', (req, res) => {
  res.json(swaggerSpec);
});


app.use('/api', booksRoutes);