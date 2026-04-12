import axios from "axios"
import { axiosInstance } from "../../config/axios.config";

export const registerHandler = async()=>{
    try {
        let res =  await axiosInstance.post("/api/v1/register")
        console.log(res.data);
        return res?.data ;
        
    } catch (error) {
        console.log("This is error in register " , error);
        
    }
}



export const loginHandler = async()=>{
    try {
        let res =  await axiosInstance.post("/api/v1/login")
        console.log(res.data);
        return res?.data ;
        
    } catch (error) {
        console.log("This is error in register " , error);
        
    }
}


export const logoutHandler = async()=>{
    try {
        let res =  await axios.post("/api/v1/logout")
        console.log(res.data);
        return res?.data ;
        
    } catch (error) {
        console.log("This is error in register " , error);
        
    }
}


export const getMeHandler = async()=>{
    try {
        let res =  await axios.post("/api/v1/get-me")
        console.log(res.data);
        return res?.data ;
        
    } catch (error) {
        console.log("This is error in register " , error);
        
    }
}


export const refreshTokenHandler = async()=>{
    try {
        let res =  await axios.post("/api/v1/refreshToken")
        console.log(res.data);
        return res?.data ;
        
    } catch (error) {
        console.log("This is error in register " , error);
        
    }
}