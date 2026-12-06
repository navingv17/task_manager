import { useState } from "react";

function Login() {
    const [logindata,setLogindata]=useState({
        email:" ",
        password:" "
    })        
    function handlechange(e){
        setLogindata({...userdata,
            [e.target.name]:e.target.value
        })
            }
    const onSubmit=async(e)=>{
        e.preventDefault()
    }
    return ( 
        <div className="flex flex-col my-4 gap-1">
            <div className="text-center font-bold text-2xl text-amber-300 font-serif">HII GUYSS</div>
                <form onSubmit={onSubmit} className="flex flex-col mx-auto gap-5 bg-gray-100 w-90 py-2 px-10 rounded-xl">
                <div className="mt-3">Name:<br></br>   <input className="border border-gray-500 rounded px-2 pt-1 pb-1 " type="text" placeholder="Enter your name" name="name"required onChange={handlechange}/></div>
                <div>Age:<br></br>     <input className="border border-gray-500 rounded px-2 pt-1 pb-1" type="number" placeholder="Enter your age" required name="age" onChange={handlechange}/></div>
                <div>Email:<br></br>   <input className="border border-gray-500 rounded px-2 pt-1 pb-1" type="email" placeholder="Enter your email" required name="email"onChange={handlechange}/></div>
                <div className="flex justify-center items-center"><button type="submit" className=" text-xs bg-amber-300 rounded py-1 px-3 mb-3 ">Register</button>
                </div>
            </form>
            </div>
     );
}

export default Login;