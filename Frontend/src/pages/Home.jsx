import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Home = () => {
    const [loggedInUser, setLoggedInUser] = useState('');
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        setLoggedInUser(localStorage.getItem('loggedInUser'));
    }, [])

    const handleLogout = (e) => {
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');
        toast.success('User Logged out');
        setTimeout(() => {
            navigate('/login');
        }, 1000);
    }

    const fetchProducts = async () => {
        try {
            const url = "http://localhost:8080/products";
            const headers = {
                "Authorization": localStorage.getItem('token')
            }
            const response = await fetch(url, { headers });
            if (!response.ok) {
                throw new Error("Session expired or invalid token please login again");
            }
            const result = await response.json();
            setProducts(result);
        } catch (err) {
            toast.error(err.message);
            setTimeout(() => {
                navigate('/login');
            }, 1000);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, [])

    return (
        <div className="dashboard-container">
            <nav className="dashboard-nav">
                <div className="nav-brand">MERN Dashboard</div>
                <div className="user-info">
                    <span className="user-name">Welcome, {loggedInUser}</span>
                    <button onClick={handleLogout} className="btn-logout">Logout</button>
                </div>
            </nav>
            <div className="dashboard-content">
                <h2>Products List</h2>
                <div className="products-grid">
                    {
                        products && products.map((item, index) => (
                            <div key={index} className="product-card">
                                <div className="product-name">{item.name}</div>
                                <div className="product-price">Rs. {item.price}</div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Home;
