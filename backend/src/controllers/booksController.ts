import { Request, Response } from 'express';
import { Books } from '../models/Books';

export const getBooks = async (req: Request, res: Response) => {
  try {
    const books = await Books.find({}, 'title publicationDate');
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching books', error });
  }
};
