import { useNavigate } from "react-router-dom";

function Login({setIsLoggedIn}){

const navigate=useNavigate();

function login(){

setIsLoggedIn(true);

navigate("/contact");

}

return(

<div className="card">

<h2>User Login</h2>

<button className="btn" onClick={login}>
Login
</button>

</div>

);

}

export default Login;