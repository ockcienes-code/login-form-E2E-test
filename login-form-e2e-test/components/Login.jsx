import { useState } from "react";
import '../src/index.css'

export default function Login(){
    const [isData,setIsData] = useState({
        email : "",
        password : "",
        terms : false
    })


    function handleChange(event){
        const { value ,name ,type, checked} = event.target;

        const newValue = type === "checkbox" ? checked : value;

        const newData = {
        ...isData,
        [name]: newValue
        }

        setIsData(newData)
    }

    function handleSubmit(e){
        e.preventDefault();
        setIsData(isData);
    }
    
    return(
        <form onSubmit={handleSubmit}>
            <h2>LOGİN FORM</h2>
            <div>
            <label htmlFor="email">
                Email : 
                <input type="email" name="email" id="email" value={isData.email} onChange={handleChange}/>
            </label>
            </div>
            <div>
            <label htmlFor="password">
                Password :
                <input type="password" name="password" id="password" value={isData.password} onChange={handleChange}/>
            </label>
            </div>
            <div>
            <label htmlFor="terms">
                <input type="checkbox" name="terms" id="terms" checked={isData.terms} onChange={handleChange}/>
                I have read and agree terms of service
            </label>
            </div>
            <button type="submit">Giriş Yap</button>
        </form>
    )
}