import './Home.css';
import { Outlet } from 'react-router-dom';
function Home(){
    return (
        <div className="home-container">
            <section className="left-section">
                <h1>DeepSense</h1>
                <h2>Equipment Inventory Management</h2>
                <p>Better management reduces overhead and helps to make better decisions easily.</p>
            </section>
            <section className="right-section">
                <Outlet/>
            </section>
        </div>
    );
}
export default Home;