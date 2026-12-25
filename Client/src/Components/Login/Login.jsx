import {useState} from 'react';
import './Login.css';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Login(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const handleLogin = async (e) =>{
        e.preventDefault();
        if(!email || !password){
            setError("Enter Email and Password");
            return;
        }
        try{
            const response = await axios.post('http://localhost:5000/api/login', {email, password});
            localStorage.setItem("user", response.data.user);
            localStorage.setItem("token", response.data.token);
            navigate('/dashboard');
        }
        catch(error){
            setError(error.response?.data?.message || "Something went wrong");
        }
    }
    return (
        <div className="login-container">
            <div className="login-content">
                <h3>Login Form</h3>
                <form onSubmit={handleLogin}>
                    <div className='form-control'>
                        <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                    </div>
                    <div className='form-control'>
                        <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                    </div>
                    {error && <p style={{color:"red"}}>{error}</p>}
                    <p>Not Registered?<Link to='/register'>Signup</Link></p>
                    <button type="submit">Login</button>
                </form>
            </div>
        </div>
    );
}
export default Login;