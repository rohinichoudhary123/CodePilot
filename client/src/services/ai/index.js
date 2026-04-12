import { axiosInstance } from "../../config/axios.config"


export const huggingHandler = async (prompt)=>{
    try {
        let res = await  axiosInstance.post("/api/v1/ai/c"+prompt)

  console.log(res?.data)
        return res?.data
    } catch (error) {
        console.log("This is error in al")
    }
}