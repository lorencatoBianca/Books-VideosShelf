import { Schema, Document } from "mongoose";
const { v4: uuidv4 } = require('uuid');

export interface IUsers extends Document<string> {
    _id : string;
    name : string;
    age : number;
    email : string;
    active : boolean;
    created_at : Date;
    updated_at : Date;
}

const UsersSchema: Schema<IUsers> = new Schema(
    {
        _id : { type : String, default: uuidv4 },
        name : { type : String, required: true },
        age : { type : Number, requried: true },
        email : { type : String, required: true },
        active : { type : Boolean, required: true },
        created_at : { type : Date, required: true, default: Date.now },
        updated_at : { type : Date, required: false }

    },
    {
        _id : false,
        versionKey : false
    }
);

export default UsersSchema; 