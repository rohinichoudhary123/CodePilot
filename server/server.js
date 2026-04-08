import app from "./src/app.js";
import createDb from "./src/config/db.js";


let port = process.env.PORT || 4000
createDb()
app.listen(port , () =>{
    console.log(`Server  is Running on port ${port} `)
})