import { axiosInstance } from "../../config/axios.config";
import asyncHandler from "../../utils/asyncHander";


export const  geminiHandler = asyncHandler (async(prompt)=>{
     let res = await axiosInstance.post("/api/v1/apiAl/gemini " + prompt)
        console.log(res.data)
        return res?.data
})
