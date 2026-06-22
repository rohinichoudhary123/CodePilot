import axios from "axios";
import { axiosInstance } from "../../config/axios.config";
import asyncHandler from "../../utils/asyncHander";

export const createFileHandler = asyncHandler(async () => {
  let res = await axiosInstance.post("/api/v1/file/createFile");
  console.log(res.data);
  return res?.data;
});

export const readFileHandler = asyncHandler(async () => {
  let res = await axiosInstance.post("/api/v1/file/readFile");
  console.log(res.data);
  return res?.data;
});

export const updateFileHandler = asyncHandler(async () => {
  let res = await axiosInstance.post("/api/v1/file/updateFile");
  console.log(res.data);
  return res?.data;
});

export const unLinkFileHandler = asyncHandler(async () => {
  let res = await axiosInstance.post("/api/v1/file/unLink");
  console.log(res.data);
  return res?.data;
});
