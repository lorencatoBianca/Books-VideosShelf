import { Schema, Document} from "mongoose"
const { v4: uuidv4 } = require('uuid');

export interface ICategories extends Document<string>{
 _id : string;
 category : string
}

const CategoriesSchema : Schema<ICategories> = new Schema (
    {
        _id : { type : String , default : uuidv4},
        category : { type : String, required: true}
    },
    {
        _id : false,
        versionKey : false,
    }
)

export default CategoriesSchema;