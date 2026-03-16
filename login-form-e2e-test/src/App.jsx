import './App.css'
import Login from "../components/Login"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Success from '../components/Success';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} exact/>
        <Route path="/success" element={<Success />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
