import {useState} from "react"

import axios from "axios"

export default function App(){
  const [username,setUsername]=useState("");
  const [pass,setPass]=useState("");
  const [msg,setMsg]=useState("");
  async function verify(e){
    e.preventDefault();
    const newCre={
      "username":username,
      "password":pass
    };
    const url="http://localhost:5000/verify";
    try{
      const response=await axios.post(url,newCre);
      setMsg(response.data.message);
    }
    catch(Error){
      if(Error.response)
          setMsg(Error.response.data.message);
    }
  }
  return (
    <div className="flex justify-center items-center m-40 dark:bg-black">
      <form onSubmit={verify} className="bg-bluishpurple lg:bg-pink-700 md:bg-red-500 dark:bg-amber-50 hover:bg-amber-500 h-full w-100 flex flex-col justify-center items-center border-2 rounded-2xl p-4 gap-4 font-bold font-mono">
        <h3>LOGIN PAGE</h3>
        <div>
          <label>Enter username:</label>
          <input type="text" onChange={e=>{setUsername(e.target.value)}} className="input-box"/>
        </div>
        
        <div>
          <label>Enter password:</label>
          <input type="text" onChange={e=>{setPass(e.target.value)}} className="input-box"/>
        </div>
        <button type="submit" className="bg-white border-2 rounded-2xl p-2 active:bg-green-500">SUBMIT</button>
        {msg && (
          <div>
            <h4>{msg}</h4>
          </div>
        )}
      </form>
    </div>
  );
}