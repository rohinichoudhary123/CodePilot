import fs from "fs";
import path from "path";
import { customError, success } from "../../utils/responseHandler.js";

export const createFolder = async (req, res) => {
  const { folderName } = req.body;
  // console.log(folderName)

  const currentDir = path.resolve() + "/assets/files" 

  fs.mkdir(`${currentDir}/${folderName}`, { recursive: true }, (err) => {
    if (err) {
      return customError(res, err.message || "Error creating folder");
    }

    return success(res, { message: "Folder created successfully ✅" });
  });
};

export const readFolder = async (req, res) => {
  let { folderName } = req.body;
  console.log(folderName);

  const currentDir = path.resolve() + "/assets";
  fs.readdir(
    `${currentDir}/${folderName}`,
    { recursive: true },
    (err, files) => {
      if (err) {
        return customError(res, err.message || "Error creating folder");
      } 
      console.log(files)

      return success(res, { message: "Folder Read SuccessFully", files });
    },
  );
};


export const UpdateFolder = async(req, res) =>{
    let {oldName , newName} = req.body
    let currentDir  = path.resolve() + "/assets"

    fs.rename(`${currentDir}/${oldName}` , `${currentDir}/${newName}` , (err)=>{
        if (err) {
        return customError(res, err.message || "Error creating folder");
      } 

        console.log(oldName)
        console.log(newName)
         return success(res, { message: "Folder Update SuccessFully", });
    })
}


export const deletedFolder = async(req, res) =>{
    let {folderName} = req.body

    let currentDir =  path.resolve() + "/assets"

    fs.rm(`${currentDir}/${folderName}` , {recursive:true , force:true} ,(err)=>{
        if (err) {
        return customError(res, err.message || "Error creating folder");
      } 
       
       return success(res, { message: "Folder  delete SuccessFully", });
    })
}