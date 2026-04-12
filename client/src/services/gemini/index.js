import { axiosInstance } from "../../config/axios.config";


export const  geminiHandler = async (prompt)=>{
    try {
        let res = await axiosInstance.post("/api/v1/apiAl/gemini " + prompt)
        console.log(res.data)
        return res?.data
    } catch (error) {
        console.log("This is error in gemini", error);
        
    }
}