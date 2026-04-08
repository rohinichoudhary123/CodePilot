import path from "path";
import fs from "fs";
import { customError, success } from "../../utils/responseHandler.js";
// export const createFile = async (req, res) => {
//   let { folderName, fileName, content } = req.body;

// //   const currentDir = path.resolve() + "/assets";
// const folderPath = path.join(path.resolve(),  "/assets", folderName)

//   const filePath = `${folderPath}/${folderName}/${fileName}`;
//   fs.writeFile(filePath, content, (err) => {
//     if (err) {
//       return customError(res, err.message || "Error Creating File");
//     }

//     return success(res, { message: " File Create SuccessFully" });
//   });
// };

// export const createFile = async (req, res) => {
//   let { folderName, fileName, content } = req.body;

//   let currentDir = path.resolve() + "/assets";

//   let folderPath = path.join(currentDir, folderName);
//   let filePath = path.join(folderPath, fileName);

//   fs.mkdir(folderPath, { recursive: true }, (err) => {
//     if (err) {
//       return customError(res, err.message || "Error creating folder");
//     }

//     fs.writeFile(filePath, { recursive: true }, (err) => {
//       if (err) {
//         return customError(res, err.message || "Error creating file");
//       }
//       return success(res, { message: "File created successfully ✅" });
//     });
//   });
// };

export const createFile = async (req, res) => {
  let { fileName, content } = req.body;

  let currentDir = path.resolve() + "/assets";

  fs.writeFile(
    `${currentDir}/${fileName}`,
    content,
    { recursive: true },
    (err) => {
      if (err) {
        return customError(res, err.message || "Error creating file");
      }
      return success(res, { message: "File created successfully ✅" });
    },
  );
};

export const readFile = async (req, res) => {
  let { fileName } = req.body;

  let currentDir = path.resolve() + "/assets";

  fs.readFile(`${currentDir}/${fileName}`, "utf-8", (err, data) => {
    if (err) {
      return customError(res, err.message || "Error creating filer");
    }
    console.log(data);

    return success(res, { message: "File Read SuccessFully", data });
  });
};

export const UpdateFile = async (req, res) => {
  let { oldName, newName } = req.body;
   let currentDir  = path.resolve() + "/assets"
  fs.rename(`${currentDir}/${oldName}`, `${currentDir}/${newName}`, (err) => {
    if (err) {
      return customError(res, err.message || "Error creating folder");
    }

    console.log(oldName);
    console.log(newName);
    return success(res, { message: "Folder Update SuccessFully" });
  });
};

export const deleteFile = async(req, res) =>{
  let{fileName} = req.body
  let currentDir =  path.resolve() + "/assets"
   fs.unlink(`${currentDir}/${fileName}` ,(err)=>{
          if (err) {
          return customError(res, err.message || "Error creating folder");
        } 
         
         return success(res, { message: "Folder  delete SuccessFully", });
      })
}
