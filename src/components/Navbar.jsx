import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar">
            <h2>React Learning App</h2>
            <div className="nav-links">
                <Link to="/api1" className="nav-link">API 1 (Users)</Link>
                <Link to="/api2" className="nav-link">API 2 (Posts)</Link>
            </div>
        </nav>
    );
}

export default Navbar;
