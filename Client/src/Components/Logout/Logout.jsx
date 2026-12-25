import { useNavigate } from "react-router-dom";
import '../../App.css';

function Logout() {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
    };
    return (
        <button type="button" className="logout-btn" onClick={handleLogout}>Logout</button>
    );
}

export default Logout;