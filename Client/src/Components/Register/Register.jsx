import {useState} from 'react';
import '../Login/Login.css';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
function Register(){
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const handleRegister = async (e) =>{
        e.preventDefault();
        if(!username || !email || !password){
            setError("All fields are required");
            return;
        }
        try{
            await axios.post('http://localhost:5000/api/register', {username, email, password});
            navigate('/login');
        }
        catch(error){
           setError(error.response?.data?.message || "Something went wrong");
        }

        
    }
    return (
        <div className="login-container">
            <div className="login-content">
                <h3>Sign Up Form</h3>
                <form onSubmit={handleRegister}>
                    <div className='form-control'>
                        <input type="text" placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)}/>
                    </div>
                    <div className='form-control'>
                        <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                    </div>
                    <div className='form-control'>
                        <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                    </div>
                    {error && <p style={{color:"red"}}>{error}</p>}
                    <p>Already have account?<Link to='/login'>Login</Link></p>
                        <button type="submit">Register</button>
                </form>
            </div>
        </div>
    );
}
export default Register;