import fs from "fs";
import path from "path";
import { customError, success } from "../../utils/responseHandler.js";

  export const createFolder = async (req, res) => {
    const { folderName } = req.body;
    // console.log(folderName)

    const currentDir = path.resolve() + "/assets" 

    fs.mkdir(`${currentDir}/${folderName}`, { recursive: true }, (err) => {
      if (err) {
        return customError(res, err.message || "Error creating folder");
      }

      return success(res, { message: "Folder created successfully " });
    });
  };



// export const createFolder = (req, res) => {
//   const { folderName, fileName } = req.body;

//   const basePath = path.resolve() + "/assets";

//   const folderPath = `${basePath}/${folderName}`;

//   const filePath = `${folderPath}/${fileName}`;

//   fs.mkdir(folderPath, { recursive: true }, (err) => {
//     if (err) {
//        return customError(res, err.message || "Error creating folder");
//     }

//     fs.writeFile(filePath, "Hello Bhai ", (err) => {
//       if (err) {
//       return customError(res, err.message || "Error creating folder");
//       }

     
//         return success(res, { message: "Folder created successfully " });
    
//     });
//   });
// };



export const readFolder = async (req, res) => {
  let { folderName } = req.body;
  console.log(folderName);

  const currentDir = path.resolve() + "/assets";
  console.log(currentDir);
  fs.readdir(
    `${currentDir}/${folderName}`,
    { recursive: true },
    (err, files) => {
      if (err) {
        return customError(res, err.message || "Error creating folder");
      } 
      console.log(files)

      let totalFiles =  files.length

      return success(res, { message: "Folder Read SuccessFully",   totalFiles ,files });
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