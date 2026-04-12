import { createSlice } from '@reduxjs/toolkit'


export const UserSlice = createSlice({
    name:"user",
    initialState:{
       Userdata:null 
    }, 
    reducers:{
        setUserData:(state , action)=>{
            state.user = action.payload
        }
    }
})


export  const {setUserData}= UserSlice.actions

export default  UserSlice.reducer