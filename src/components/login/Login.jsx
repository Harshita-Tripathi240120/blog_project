import axios from 'axios';
import React, { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export const Login = () => {
    const [login, setLogin] = useState({
        username: '',
        password: ''
    })
    const navigate = useNavigate()

    const handler = (e) => {
        const { name, value } = e.target;
        setLogin({ ...login, [name]: value })

    }

    const goToSign = () => {
        navigate("/signup")
    }
    const handleLogin = async (e) => {
        try {
            e.preventDefault();
            console.log(login);
            const loginResponse = await axios.post("http://localhost:4004/api/login", login)
            console.log(loginResponse);
            if (loginResponse.status === 201) {
                localStorage.setItem("authToken", loginResponse.data.token)
                // toast.success(res.data.message);
                navigate("/")
            }


        } catch (err) {
            console.log(err);

        }

    }
    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100">
            <Toaster />
            <div className="col-md-6 col-lg-5">
                <div className="card shadow p-4">
                    <h4 className="text-center mb-4">Login to Your Account</h4>
                    <form onSubmit={handleLogin}>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email ID</label>
                            <input
                                type="text"
                                className="form-control"
                                name="username"
                                onChange={handler}
                                placeholder="Enter your email"
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                name="password"
                                onChange={handler}
                                placeholder="Enter your password"
                            />
                        </div>
                        <div className="d-grid gap-2">
                            <button type="submit" className="btn btn-primary">
                                Login
                            </button>
                        </div>
                        <p className="form-text text-center mt-3">
                            Don't have an account? <a href="#" onClick={goToSign}>Sign Up</a>
                        </p>
                    </form>
                </div>
            </div>
        </div>

    )
}
