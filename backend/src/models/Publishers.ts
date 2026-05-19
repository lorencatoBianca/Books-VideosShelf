import { Document, Schema } from "mongoose";
const { v4 : uuidv4 } = require('uuid');

export interface IPublishers extends Document<string>{
    _id : string;
    publish : string; 
}

const PublishersSchema : Schema<IPublishers> = new Schema (
    {
        _id : { type : String , default : uuidv4},
        publish : { type : String, required : true}
    },
    {
        _id : false,
        versionKey : false
    }
)