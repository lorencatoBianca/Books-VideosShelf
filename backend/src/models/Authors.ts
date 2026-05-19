import { Schema, Document } from "mongoose";
const { v4: uuidv4 } = require('uuid');

export interface IAuthors extends Document<string> {
    _id : string;
    name : string;
    lifespan : string;
    genere : string;
    nationality : string;
}

const UsersSchema: Schema<IAuthors> = new Schema(
    {
        _id : { type : String, default: uuidv4 },
        name : { type : String, required: true },
        lifespan : { type : String, requried: true },
        genere : { type : String, required: true },
        nationality : { type : String, required: true }
    },
    {
        _id : false,
        versionKey : false
    }
);

export default UsersSchema; 