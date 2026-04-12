import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "Username is required"],
    },
    lastName: {
      type: String,
      required: [true, "Username is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: [true, " Email unique required"],
    },
    password: {
      type: String,
      required: [true, "password is required"],
    },
    github: {
      type: String,
    },

    refreshToken: {
      type: String,
    },
   accessToken:{
        type:String
    }
  },
  {
    timestamps: true,
  },
);

const userModel = mongoose.model("User", userSchema);

export default userModel;
