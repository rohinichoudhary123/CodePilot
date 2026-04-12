import { axiosInstance } from "../../config/axios.config"


export const createFolder =  async ()=>{
    try {
        let res = await axiosInstance.post("/api/v1/folder/create")
        console.log(res.data)
        return res?.data
    } catch (error) {
         console.log("This is error in createFolder", error)
    }
}




export const readFolder =  async ()=>{
    try {
        let res = await axiosInstance.post("/api/v1/folder/readFolder")
        console.log(res.data)
        return res?.data
    } catch (error) {
         console.log("This is error in readFolder", error)
    }
}



export const renameFolder =  async ()=>{
    try {
        let res = await axiosInstance.post("/api/v1/folder/rename")
        console.log(res.data)
        return res?.data
    } catch (error) {
         console.log("This is error in renameFolder", error)
    }
}


export const deletedFolder =  async ()=>{
    try {
        let res = await axiosInstance.post("/api/v1/folder/deleted")
        console.log(res.data)
        return res?.data
    } catch (error) {
         console.log("This is error in  deleted", error)
    }
}