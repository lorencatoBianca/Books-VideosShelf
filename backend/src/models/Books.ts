import mongoose, { Schema, Document } from 'mongoose';
const { v4: uuidv4 } = require('uuid');


export interface IBooks extends Document<string> {
  _id : string,
  title : string;
  originalTitle? : string;
  authors : string[];
  publisher : string;
  category : string;
  nationality : string;
  totalPage : number;
  synopsis : string;
  coverUrl : string;
  publicationDate : Date;
  series? : string;
}

const BooksSchema: Schema = new Schema(
  {
    _id : { type : String, default : uuidv4 },
    title: { type : String, required : true },
    originalTitle : { type: String, required: false },
    authors : [{ type : Schema.Types.ObjectId, ref :  'Authors', required : true }],
    publicationDate : { type : Date, required : true },
    puslisher : { type : Schema.Types.ObjectId, ref : 'Publishers', required : true },
    category : { type : Schema.Types.ObjectId, ref : 'Categories', required : true },
    nationality : { type : Schema.Types.ObjectId, ref : 'Nationalities', required : true },
    totalPage : { type : Number, required : true },
    synopsis : { type : String, required : true },
    coverUrl : { type : String, required : true },
    series : { type : String , requiored : false}
  },
  {
    _id: false,
    versionKey: false,
  }
);

export const Books = mongoose.model<IBooks>('Books', BooksSchema);
