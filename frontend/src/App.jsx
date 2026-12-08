import {useState} from "react"
import "./App.css"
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
    <div>
      <form onSubmit={verify}>
        <h3>LOGIN PAGE</h3>
        <label >Enter username:</label>
        <input type="text" onChange={e=>{setUsername(e.target.value)}}/>
        <label >Enter password:</label>
        <input type="text" onChange={e=>{setPass(e.target.value)}}/>
        <button type="submit">SUBMIT</button>
        {msg && (
          <div>
            <h4>{msg}</h4>
          </div>
        )}
      </form>
    </div>
  );
}