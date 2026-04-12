import axios from "axios";
import { axiosInstance } from "../../config/axios.config";

export const createFileHandler = async () => {
  try {
    let res = await axiosInstance.post("/api/v1/file/createFile");
    console.log(res.data);
    return res?.data;
  } catch (error) {
     console.log("This is error in createFile" ,error);
    
  }
};

export const readFileHandler = async () => {
  try {
    let res = await axiosInstance.post("/api/v1/file/readFile");
    console.log(res.data);
    return res?.data;
  } catch (error) {
    console.log("This is error in readfile" ,error);
    
  }
};


export  const  updateFileHandler = async()=>{
    try {
         let res =  await axiosInstance.post("/api/v1/file/updateFile")
   console.log(res.data)
         return res?.data;
    } catch (error) {
         console.log("This is error in updateFile" ,error);
    
    }
}


export  const  unLinkFileHandler = async()=>{
    try {
         let res =  await axiosInstance.post("/api/v1/file/unLink")
   console.log(res.data)
         return res?.data;
    } catch (error) {
         console.log("This is error in UnlikeFile" ,error);
    
    }
}