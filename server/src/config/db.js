
import mongoose from "mongoose"

const createDb = async()=>{
    try {
        let res = await mongoose.connect("mongodb://0.0.0.0/codepilot")
        if(res){
            console.log("Mongoose is connected");
            
        }
    } catch (error) {
        console.log("mongoose is not connected");
        
    }
}

export default createDb