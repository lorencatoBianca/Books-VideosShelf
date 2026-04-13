import mongoose, { Schema, Document } from 'mongoose';

export interface IBooks extends Document {
  title: string;
  originalTitle: string;
  authors: string[];
  publisher: string;
  category: string;
  nationality: string;
  totalPage: number;
  synopsis: string;
  coverUrl: string;
  publicationDate: Date;
}

const BooksSchema: Schema = new Schema({
  title: { type: String, required: true },
  originalTitle: { type: String, required: false },
  authors: [{ type: Schema.Types.ObjectId, ref: 'Authors', required: true }],
  publicationDate: { type: Date, required: true },
  puslisher: { type: Schema.Types.ObjectId, ref: 'Publishers', required: false },
  category: { type: Schema.Types.ObjectId, ref: 'Categories', required: false },
  nationality: { type: Schema.Types.ObjectId, ref: 'Nationalities', required: true },
  totalPage: { type: Number, required: true },
  synopsis: { type: String, required: true },
  coverUrl: { type: String, required: true },

});

export const Books = mongoose.model<IBooks>('Books', BooksSchema);
