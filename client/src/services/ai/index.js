import { axiosInstance } from "../../config/axios.config";
import asyncHandler from "../../utils/asyncHander";

export const huggingHandler = asyncHandler(async (prompt) => {
  let response = await axiosInstance.post("/api/v1/ai/c" + prompt);
  console.log(response?.data);
  return response?.data;
});
