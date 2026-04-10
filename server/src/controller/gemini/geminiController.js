import { asyncHandler } from "../../utils/asyncHandler.js";
import { callGemini } from "../../utils/gemini.utils.js";
import { success } from "../../utils/responseHandler.js";

export const geminiController = asyncHandler(async (req, res) => {
  let { prompt } = req.params;

  if (!prompt) return (res, 400, {}, "prompt is required");

  const response = await callGemini(prompt);
  console.log(response);
  console.log(prompt);
  if (!response) {
    return customError(res, {}, 400, "No response received form hugging face");
    
  }
   return success(res, {response} , 200 , "Response received successFully")
});
