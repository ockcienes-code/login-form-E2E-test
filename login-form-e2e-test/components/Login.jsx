import { useState } from "react";
import '../src/index.css'
import Success from "./Success"
import { useNavigate } from "react-router-dom";

export default function Login(){
    const [isData,setIsData] = useState({
        email : "",
        password : "",
        terms : false
    })
    const [isValid,setIsValid] = useState(false);
    const navigate = useNavigate();

    const emailRegex = /\S+@\S+\.\S+/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9]).{8,}$/;

    const [errors,setErrors] = useState({
        email: "Please enter a valid email address.",
        password: "Please enter at least 8 characters, using both uppercase and lowercase letters and symbols.",
        terms : "Please check the term of service box."
    })

    const [error,setError] = useState({
        email : false,
        password : false,
        terms : false
    })

    const regex = {
    email: emailRegex,
    password: passwordRegex
   }

    function handleChange(event){
        const { value ,name ,type, checked} = event.target;

        const newValue = type === "checkbox" ? checked : value;

        const newData = {
        ...isData,
        [name]: newValue
        }

        setIsData(newData)

        if(type !== "checkbox" && newData[name] === ""){
        setError(prev => ({ ...prev, [name]: false }))
        } 
        else if(type === "checkbox"){
        setError(prev => ({ ...prev, [name]: !newValue }))
        } 
        else if(regex[name] && !regex[name].test(newValue)){
        setError(prev => ({ ...prev, [name]: true }))
        } 
        else {
        setError(prev => ({ ...prev, [name]: false }))
        }

        const formIsValid = 
        regex.email.test(newData.email) &&
        regex.password.test(newData.password) &&
        newData.terms === true;

        setIsValid(formIsValid);
    }

    function handleSubmit(e){
        e.preventDefault();
        if (
            isData.email === "enestest@gmail.com" &&
            isData.password === "123Asd*/" &&
            isData.terms
            ) {
            navigate("/success"); 
            } else {
            alert("Hatalı bilgiler veya şartlar kabul edilmedi!");
        }
    }
    
    return(
    <form onSubmit={handleSubmit}>
        <h2>LOGIN FORM</h2>

        <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
            type="email"
            name="email"
            id="email"
            value={isData.email}
            onChange={handleChange}
            />
            {error.email && <p>{errors.email}</p>}
        </div>

        <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
            type="password"
            name="password"
            id="password"
            value={isData.password}
            onChange={handleChange}
            />
            {error.password && <p>{errors.password}</p>}
        </div>

        <div className="form-group">
            <label htmlFor="terms">
            <input
                type="checkbox"
                name="terms"
                id="terms"
                checked={isData.terms}
                onChange={handleChange}
            />
            I have read and agree terms of service
            </label>
            {error.terms && <p>{errors.terms}</p>}
        </div>

        <button type="submit" disabled={!isValid}>
            Giriş Yap
        </button>
    </form>
    )
}