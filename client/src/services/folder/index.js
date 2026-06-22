import { axiosInstance } from "../../config/axios.config"
import asyncHandler from "../../utils/asyncHander"


export const createFolder =   asyncHandler(async()=>{
     let res = await axiosInstance.post("/api/v1/folder/create")
        console.log(res.data)
        return res?.data
})





export const readFolder =   asyncHandler(async()=>{
     let res = await axiosInstance.post("/api/v1/folder/readFolder")
        console.log(res.data)
        return res?.data
})




export const renameFolder = asyncHandler(async()=>{
      let res = await axiosInstance.post("/api/v1/folder/rename")
        console.log(res.data)
        return res?.data
})


export const deletedFolder =  asyncHandler(async()=>{
    let res = await axiosInstance.post("/api/v1/folder/deleted")
        console.log(res.data)
        return res?.data
})