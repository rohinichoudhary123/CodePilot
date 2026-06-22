import axios from "axios";
import { axiosInstance } from "../../config/axios.config";
import asyncHandler from "../../utils/asyncHander";
import { setUserData } from "../../redux/feature/userSlice";


// export const registerHandler = asyncHandler(async (data) => {

   
//   let response = await axiosInstance.post("/api/v1/register" , data);
//   console.log(response.data);
// return response?.data
// });

export const registerHandler = (data) => async (dispatch) => {
  const res = await axiosInstance.post("/api/v1/register", data);
  dispatch(setUserData(res.data));
  console.log(res.data);
  
};
export const loginHandler = asyncHandler(async (data) => {
  let response = await axiosInstance.post("/api/v1/login" , data);

  console.log(response);
  return response?.data
});

 export const logoutHandler = asyncHandler(async(data)=>{
    let response = await axiosInstance.get("/api/v1/logout")

    console.log(response.data);
    return response?.data
    
 })

 export const getMeHandler = asyncHandler(async(data)=>{
    let response = await axiosInstance.get("/api/v1/get-me")

    console.log(response?.data);
    return response?.data
    
 })


 export const refreshTokenHandler = asyncHandler(async(data)=>{
    let response = await axiosInstance.get("/api/v1/refreshToken")

    console.log(response?.data);
    return response?.data
    
 })


