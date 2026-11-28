import { LangEnum } from "../enums/index.js"

export default (lang)=>{
  let langString = lang == LangEnum.ar ? "ar":"en"
  return messages[langString]
}


let messages = {
  shortPassword: {
    ar : "كلمة السر قصيرة جدا" , en :"password is too short"
  } ,
  invalidEmail  :{
    ar: "إيميل غير صالح" , en:"Invalid Email"
  }

}

export const keys = messages


