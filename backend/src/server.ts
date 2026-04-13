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
app.use('/api', booksRoutes);

// Placeholder endpoints
app.get('/api/books/:id', (req: Request, res: Response) => {
  res.json({
    id: req.params.id,
    title: `Book Title ${req.params.id}`,
    author: 'Author Name',
    description: 'This is a placeholder description for the book.',
    coverUrl: 'https://via.placeholder.com/150',
  });
});

app.get('/api/videos/:id', (req: Request, res: Response) => {
  res.json({
    id: req.params.id,
    title: `Video Title ${req.params.id}`,
    director: 'Director Name',
    description: 'This is a placeholder description for the video.',
    posterUrl: 'https://via.placeholder.com/150',
  });
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/docs.json', (req, res) => {
  res.json(swaggerSpec);
});