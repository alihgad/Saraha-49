import ur from "../../database/repo/user.repo.js"
import { authEnum, myCompare, NotFoundException, tokenTypeEnum, UnauthorizedException } from "../index.js"
import { verifyToken } from "../security/jwt.js"


export const auth = ({ tokenType = tokenTypeEnum.ACCESS }) => {
  return async (req, res, next) => {
    if(!req?.headers?.authorization) UnauthorizedException("not allowed")
    let [prefix, token] = req.headers.authorization.split(" ")
    if (!token) {
      exceptions.BadRequestException("token not provided")
    }

    let {user,payload} =  await authLogic(prefix, token , tokenType )
    req.user = user
    req.payload = payload
    next()
  }
}


export const authLogic = async(prefix ,token ,tokenType )=>{
  
    switch (prefix) {
      case authEnum.basic:
        let data = Buffer.from(token, "base64").toString()
        console.log({ data })
        let [email, password] = data.split(":")
        let user = await ur.findOne({filter:{ email }})

        if (!user) NotFoundException("user not found")

        let correctPassword = await myCompare({ plainText : password , encrypted : user.password })

        if (!correctPassword) NotFoundException("user not found")
        return {user}

        break

      case authEnum.Bearer:
        let payload = await verifyToken({
          token,
          tokenType
        })
        let userExists = await ur.findById({id:payload.sub})
        if(!userExists) NotFoundException("user not exists")
        return {user:userExists , payload}
        break

      default:
        BadRequestException("Invalid auth method")
        break;

    }
}