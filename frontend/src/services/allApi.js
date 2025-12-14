import { commomApi } from "./commonApi"
import { serverURL } from "./serverURL"

// register - content type - application/json
export const registerAPI = async(reqBody)=>{
    return await commomApi(`POST`,`${serverURL}/register`,reqBody)
}


// login
export const loginAPI = async(reqBody)=>{
    return await commomApi(`POST`,`${serverURL}/login`,reqBody)
}
