import { useForm } from "react-hook-form";
import { registerSchema } from "./components/FormSchema/registerSchema";
import {zodResolver} from "@hookform/resolvers/zod"
function Register() {
    const {register,handleSubmit}=useForm({
        resolver:zodResolver(registerSchema)
    })      
    const print=async(data)=>{
        console.log(data)
        
    }
    return ( 
        <div className="flex flex-col my-4 gap-1">
            <div className="text-center font-bold text-2xl text-blue-900 font-serif">HII GUYSS</div>
                <form onSubmit={handleSubmit(print)} className="flex flex-col mx-auto gap-5 bg-gray-100 w-90 py-2 px-10 rounded-xl">
                <div className="mt-3">
                Name:<br></br>   <input className="border border-gray-500 rounded px-2 pt-1 pb-1 "  {...register("name")} type="text" placeholder="Enter your name" name="name"required/></div>
                <div>
                    Email:<br></br>   <input className="border border-gray-500 rounded px-2 pt-1 pb-1"  {...register("email")} type="email" placeholder="Enter your email" required name="email"/></div>
                <div>
                    Password:<br></br><input className="border border-gray-500 rounded px-2 pt-1 pb-1"  {...register("password")} type="text" placeholder="Enter your password" required name="password"/></div>
                <div className="flex justify-center items-center">
                    <button type="submit" className=" hover:bg-blue-400 hover:-translate-y-0.5 
                     transition duration-200 text-xs bg-blue-600 rounded py-1 px-3 mb-3 ">Register</button>
                </div>
            </form>
            </div>
     );
}

export default Register;