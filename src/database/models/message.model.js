import mongoose, { mongo, Schema, Types } from "mongoose"
import { maxLength, minLength } from "zod"


let messageSchema = new Schema({
  receiverId:{
    type : Types.ObjectId,
    required:true
  },
  senderId:{
    type : Types.ObjectId,
  },
  attachments:{
    type : [String]
  },
  content :{
    type : String,
    minLength : 5,
    maxLength : 5000,
    required:function(){
      return this.attachments.length < 1 
    }
  }
} , {
  timestamps : true,
  strict : true,
  strictQuery:true,
  toJSON:{
    virtuals:true
  },
  toObject:{
    virtuals:true
  }
})


export const messageModel = mongoose.model("message" , messageSchema)