import {Router} from "express"
import * as ms from "./message.service.js"
import { auth, fileTypes, multerMiddleWare, processFiles, response, tokenTypeEnum, validation } from "../../common/index.js"
import { createMessageSchema, deleteMessagesSchema, getMessagesSchema } from "./message.validation.js"
import { authLogic } from "../../common/middleware/authentcation.js"


export const messageController = Router({
  caseSensitive : true,
  strict:true,
  mergeParams:true
})

let optionalAuth = async (req,res,next)=>{
  if(req?.headers?.authorization){
    
    let [prefix, token] = req.headers.authorization.split(" ")
    let {user , payload} = await authLogic(prefix, token , tokenTypeEnum.ACCESS )
    req.user = user
    req.payload = payload
    next()
  }else{

    next()
  }


}

messageController.post("/",optionalAuth  , multerMiddleWare({
  storageFolder : "message",
  types : fileTypes.image
}).array("attachments") , processFiles({
  storageFolder : "message",
  types : fileTypes.image
}) , validation(createMessageSchema) ,async (req,res,next)=>{
  let data = await ms.createMessage(req.validate.body , req.validate.files , req.user)
  response({
    res ,
    message :"Message created",
    data
  })
})

messageController.get("/gteMessages",auth({tokenType : tokenTypeEnum.ACCESS}) ,validation(getMessagesSchema) , async(req,res,next)=>{
  let data = await ms.getAllMessages(req.user , req.validate.query)
  response({
    res , message:"Data fetched" , data
  })
})

messageController.delete("/:messageId",auth({tokenType : tokenTypeEnum.ACCESS}) ,validation(deleteMessagesSchema) , async(req,res,next)=>{
  let data = await ms.deleteMessage(req.user , req.validate.params)
  response({
    res , message:"Data deleted" , data
  })
})









