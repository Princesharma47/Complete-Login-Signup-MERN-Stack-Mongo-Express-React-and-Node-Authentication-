import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
    const [loginInfo, setLoginInfo] = useState({
        email: '',
        password: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setLoginInfo({ ...loginInfo, [name]: value });
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        const { email, password } = loginInfo;
        if (!email || !password) {
            return toast.error('Email and password are required');
        }
        try {
            const url = "http://localhost:8080/api/auth/login";
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(loginInfo)
            });
            const result = await response.json();
            const { success, message, jwttoken, name, error } = result;
            if (success) {
                toast.success(message);
                localStorage.setItem('token', jwttoken);
                localStorage.setItem('loggedInUser', name);
                setTimeout(() => {
                    navigate('/home');
                }, 1000);
            } else if (error) {
                const details = error?.details[0].message;
                toast.error(details);
            } else {
                toast.error(message);
            }
        } catch (err) {
            toast.error("Internal server error or network issue.");
        }
    }

    return (
        <div className="auth-wrapper">
            <div className="glass-container">
                <h1 className="title">Welcome Back</h1>
                <p className="subtitle">Please login to your dashboard.</p>
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label htmlFor='email'>Email</label>
                        <input
                            onChange={handleChange}
                            type='email'
                            name='email'
                            autoFocus
                            placeholder='Enter your email...'
                            value={loginInfo.email}
                            className="form-control"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor='password'>Password</label>
                        <input
                            onChange={handleChange}
                            type='password'
                            name='password'
                            placeholder='Enter your password...'
                            value={loginInfo.password}
                            className="form-control"
                        />
                    </div>
                    <button type='submit' className="btn-primary">Login</button>
                    <div className="auth-link">
                        Don't have an account? 
                        <Link to="/signup">Signup</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login;
