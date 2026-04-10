import useHuggingFace from "../../utils/ai.utils.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { customError, success } from "../../utils/responseHandler.js";

export const chat = asyncHandler(async(req, res)=>{
    // const {prompt} = req.body;
    const { prompt } = req.params;


    if(!prompt) return customError(res, 400 , {} ,"Prompt is required" )

    const response = await useHuggingFace(prompt , process.env.HF_TOKEN)
    console.log("This is Key " , prompt)
    console.log(process.env.HF_TOKEN)
     console.log("Response in controller" , response)
     
    
    if(!response){
        return customError(res ,{}, 400 ,  "No response received form hugging face")
    }


    return success(res, {response} , 200 , "Response received successFully")
})