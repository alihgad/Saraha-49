import{z} from "zod"
import getErrorMessage , {keys} from  "./getErrorMessage.js"
import { Types } from "mongoose"

export default {
  // password : (lang)=>z.string().min(5,{error:(lang == LangEnum.ar ? "كلمة السر قصيرة جدا" : "more than 5")}).max(20),
  password : (lang)=>z.string().min(5,{error:getErrorMessage(keys.invalidEmail , lang)}).max(20),
  id: (lang)=>z.string().length(24).refine((data)=> Types.ObjectId.isValid(data)),
  file : (lang)=>z.strictObject({
    fieldname : z.string(),
    originalname : z.string(),
    encoding : z.string(),
    mimetype : z.string(),
    size:z.number(),
    path : z.string(),
    destination : z.string().optional(),
    filename : z.string().optional(),
    buffer : z.instanceof(Buffer).optional()
  }),

    limit : (lang)=>z.coerce.number().default(10),
    page : (lang)=>z.coerce.number().default(1)
  
}