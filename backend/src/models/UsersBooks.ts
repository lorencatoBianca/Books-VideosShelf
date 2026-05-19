import { Schema, Document } from "mongoose";
const { v4: uuidv4 } = require("uuid");


export enum BookStatus {
  IN_PROGRESS   = "Currently reading",
  READ          = "Read",
  WANT_TO_READ  = "TBR",
  ABANDONED     = "DNF",
  LISTENING_TO = "Listening to",
  ON_HOLD= "On hold"
}


export interface IUsersBooks extends Document<string> {
  _id : string;
  bookID : string;
  status: BookStatus;
  currentPage : number;
  progress : number;
  start_date : Date;
  end_date? : Date;
  rating : number;
  favorite : boolean;
  yearPurchased : number;
  monthPurchased: number;
  reread: boolean;
  bookType: string;
  collectionOrClub? : string;
  giftSwappedBonoed : boolean;
}

const UsersBooksSchema : Schema<IUsersBooks> = new Schema(
  {
    _id : { type : String,  default : uuidv4 },
    bookID :             { type : String,  required : true },
    status :             { type : String , ref : 'Status' ,  required : true },
    currentPage :        { type : Number,  required : true, default : 0 },
    progress :           { type : Number,  required : true, min : 0, max : 100, default : 0 },
    start_date :         { type : Date,    required : true },
    end_date :           { type : Date,    required : false },
    rating :             { type : Number,  required : true, min : 0, max : 5 },
    favorite :           { type : Boolean, required : true, default : false },
    yearPurchased :      { type : Number,  required : true },
    monthPurchased :     { type : Number,  required : true, min : 1, max : 12 },
    reread :             { type : Boolean, required : true, default : false },
    bookType :           { type : String,  required : true },
    collectionOrClub :   { type : String,  required : false },
    giftSwappedBonoed :  { type : Boolean, required : true, default : false }
  },
  {
    _id : false,
    versionKey : false
  }
);

export default UsersBooksSchema;