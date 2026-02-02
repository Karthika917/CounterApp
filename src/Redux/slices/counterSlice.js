import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
    name:"counter",
    initialState:{
        count:0
    },
    reducers:{
        increment:(state)=>{
            state.count++
        },
        reset:(state)=>{
            state.count=0
        },
        decrement:(state)=>{
            state.count--
        },
        incrementByAmount:(state,action)=>{
            state.count+=parseInt(action.payload)
        }
    }
})

export default counterSlice.reducer
export const {increment,reset,decrement,incrementByAmount}=counterSlice.actions