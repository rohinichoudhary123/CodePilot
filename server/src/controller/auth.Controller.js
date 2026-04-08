import userModel from "../model/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { created, customError, success } from "../utils/responseHandler.js";
// export const registerController = asyncHandler(async (req, res) => {
//     let{userName , email , password , github} = req.body

//     if(!userName || !email || !password || !github){
//         throw new ErrorHandler("All field are required" , 400)
//     }
//     let isExist = await userModel.findOne({email})

//     if(isExist){
//         throw new ErrorHandler("User already Exist" , 400 )
//     }
//     let hashPass = await  bcrypt.hash(password , 10)

//     let newUser = await userModel.create({
//         userName,
//         email,
//         password:hashPass,
//         github
//     })

//     if(!newUser) throw new ErrorHandler("SomeThing went Wrong" , 404)

//      let token =   jwt.sign({id:newUser._id} , process.env.JWT_SECRET,{
//         expiresIn:"7d"
//      })

//      res.cookie("token" , token)

//      return res.status(201).json({

//      })
// });

export const registerController = asyncHandler(async (req, res) => {
  let { userName, email, password } = req.body;

  if (!userName || !email || !password)
     customError(res, {}, "All field are required", 400);

  let isExist = await userModel.findOne({ email });

  if (isExist) return customError(res, {}, "User Already Exist", 400);

  let hashPass = await bcrypt.hash(password, 10);

  let newUser = await userModel.create({
    userName,
    email,
    password: hashPass,
  });

  if (!newUser) return customError(res, {}, "Something went wrong", 400);

  let token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
  });

  return created(
    res,
    {
      userName: newUser.userName,
      email: newUser.email,
      password: newUser.password,
    },
    "User Register SuccessFully",
    201,
  );
});

export const loginController = asyncHandler(async (req, res) => {
  let { email, password } = req.body;

  if (!email || !password)
    return customError(res, {}, 400, "All field are required");

  let isExist = await userModel.findOne({ email });

  if (!isExist) return customError(res, {},  404,"User Not Found");

  let isMatch = await bcrypt.compare( password ,isExist.password );

  if (!isMatch)
    return customError(res, {},   404 ,"Email and Password is  incorrect");

  let token = jwt.sign({ id: isExist._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
  });
  return success(
    res,
    { email: isExist.email, password: isExist.password },
    "User Login successFully ",
    200,
  );
});

export const logoutController = asyncHandler(async (req, res) => {
res.clearCookie("token");

  return success(res, {}, "User Logout SuccessFully", 200);
});
