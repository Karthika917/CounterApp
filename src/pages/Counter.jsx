import React, { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { increment,reset,decrement,incrementByAmount} from "../Redux/slices/counterSlice";

function Counter(){

    const count = useSelector(state=>state.counterReducer.count)    //useSelector lets a React component read Redux state and re-render when that state changes.
    console.log(count)

    const dispatch = useDispatch()        //useDispatch is used for dispatching an action that causes reducers to update the store state.

    const [amount,setAmount] = React.useState(0)
return(
    <>
    <div className=' container d-flex justify-content-center align-items-center min-vh-100'>
        <div className='border border-3 p-4'>
           <h2 className='text-center text-white'>Counter</h2>
           <h2 className='text-center text-white'>{count}</h2>
           <div className='d-flex gap-5'>
           <button className='btn btn-success' onClick={()=>{dispatch(increment())}}>+ Increment</button>
           <button className='btn btn-info' onClick={()=>{dispatch(reset())}}>Reset</button>
           <button className='btn btn-danger' onClick={()=>{dispatch(decrement())}}>- Decrement</button>
           </div>
           <div className="w-100 my-3 d-flex gap-2">
             <input type="text" className="form-control w-75" onChange={(e)=>{setAmount(e.target.value)}} />
             <button className="btn btn-primary w-25" onClick={()=>{dispatch(incrementByAmount(amount))}}>ADD</button>
           </div>
        </div>
     </div>
    </>
)
}


export default Counter