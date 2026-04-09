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

  const refreshToken = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  let refreshTokenHash = await bcrypt.hash(refreshToken, 10);

  newUser.refreshToken = refreshTokenHash;

  await newUser.save();

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
  });

  let accessToken = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
    expiresIn: "15",
  });
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });

  return created(
    res,
    {
      userName: newUser.userName,
      email: newUser.email,
      password: newUser.password,
      accessToken: accessToken,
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

  if (!isExist) return customError(res, {}, 404, "User Not Found");

  let isMatch = await bcrypt.compare(password, isExist.password);

  if (!isMatch)
    return customError(res, {}, 404, "Email and Password is  incorrect");

  const refreshToken = jwt.sign({ id: isExist._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  let refreshTokenHash = await bcrypt.hash(refreshToken, 10);

  isExist.refreshToken = refreshTokenHash;

  await isExist.save();

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
  });

  let accessToken = jwt.sign({ id: isExist._id }, process.env.JWT_SECRET, {
    expiresIn: "15",
  });
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });

  return success(
    res,
    { email: isExist.email, password: isExist.password , accessToken:accessToken },
    "User Login successFully ",
    200,
  );
});

export const getMeController = asyncHandler(async (req, res) => {
  let token = req.cookie.accessToken;

  if (!token) return customError(res, {}, 401, "Token Not Found");

  let decode = jwt.verify(token, process.env.JWT_SECRET);

  let user = await userModel.findById(decode.id);

  return success(
    res,
    { username: user.userName, email: user.email },
    200,
    "User Fetched",
  );
});

export const refreshTokenController = asyncHandler(async (req, res) => {
  let refreshToken = req.cookie.refreshToken;
  if (!refreshToken) return customError(res, {}, 401, "refreshToken Not Found");
  console.log( "refreshToken decode name",refreshToken);
  

  let decode = jwt.verify(refreshToken, process.env.JWT_SECRET);
  console.log(" refreshToken decode name " ,decode);
  

  let user = await userModel.findById(decode.id);
  console.log("refreshToken user name");
  

  // let refreshTokenHash = await bcrypt.hash(refreshToken, 10);

  let accessToken = jwt.sign({ id: decode.id }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });
  let newRefreshToken = jwt.sign({ id: decode.id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  let newRefreshTokenHash = await bcrypt.hash(newRefreshToken, 10);
  user.refreshToken = newRefreshTokenHash;
  await user.save();
  res.cookie("refreshToken", newRefreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 7 * 60 * 60 * 1000, // 7 day
  });

  return success(
    res,
    {
      accessToken: accessToken,
    },
    "Access token refreshed",
    200,
  );
});
// export const logoutController = asyncHandler(async (req, res) => {
//   let { refreshToken, accessToken } = req.cookie;

//   if (!refreshToken || accessToken)
//     return customError(
//       res,
//       400,
//       {},
//       " refreshToken and accessToken token Not Missing",
//     );

//   const user = await userModel.findById(req.user.id);

//   if (!user) return customError(res, 400, {}, "User Not FOund");

//   const isValid = await bcrypt.compare(refreshToken, user.refreshToken);

//   if (!isValid) return customError(res, 400, {}, "Invalid Token");

//   user.refreshToken = "";
//   await user.save();

//   res.clearCookie("refreshToken");
//   res.clearCookie("accessToken");

//   return success(res, 200 , {} , "User LogOut SuccessFully")
// });


export const logoutController = asyncHandler(async(req, res)=>{
   let  refreshToken = req.cookies.refreshToken
   let accessToken = req.cookies.accessToken
  if(!refreshToken || !accessToken) return customError(res , 400 , {} ,"RefreshToken Missing")

    let decode = jwt.verify(refreshToken , process.env.JWT_SECRET)

    let user = await userModel.findById(decode.id)
    if(!user) return customError(res, 400 , {} ,"User not Found")

    user.refreshToken = ""
    await user.save()  
   res.clearCookie("refreshToken")
  res.clearCookie("accessToken") 


  return success(res, 200 , {} ,"User  logout SuccessFully")
})