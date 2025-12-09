import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
    return (
        <div className="container-fluid vh-100">
            <div className="row h-100 g-0">
                {/* Left Side - Branding & Visuals */}
                <div className="col-lg-6 d-none d-lg-flex flex-column align-items-center justify-content-center bg-primary text-white p-5 position-relative overflow-hidden">
                    <div className="position-absolute top-0 start-0 w-100 h-100" style={{
                        background: 'linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)',
                        opacity: 0.9
                    }}></div>

                    {/* Decorative Circles */}
                    <div className="position-absolute rounded-circle bg-white opacity-10" style={{ width: '300px', height: '300px', top: '-50px', left: '-50px' }}></div>
                    <div className="position-absolute rounded-circle bg-white opacity-10" style={{ width: '200px', height: '200px', bottom: '10%', right: '10%' }}></div>

                    <div className="position-relative z-1 text-center">
                        <div className="mb-4">
                            <i className="bi bi-mortarboard-fill display-1"></i>
                        </div>
                        <h1 className="display-4 fw-bold mb-3">Excellence Academy</h1>
                        <p className="lead mb-4 opacity-75">Empowering Education through Technology.</p>
                        <p className="opacity-75" style={{ maxWidth: '500px' }}>
                            Streamline your school management with our comprehensive ERP solution.
                            Manage students, teachers, exams, and more with ease.
                        </p>
                    </div>
                </div>

                {/* Right Side - Login Form */}
                <div className="col-lg-6 d-flex align-items-center justify-content-center bg-body p-5">
                    <div style={{ maxWidth: '450px', width: '100%' }}>
                        <div className="text-center mb-5">
                            <h2 className="fw-bold text-primary mb-2">Welcome Back!</h2>
                            <p className="text-muted">Please sign in to your account to continue.</p>
                        </div>

                        <form>
                            <div className="form-floating mb-3">
                                <input type="email" className="form-control rounded-pill px-4" id="email" placeholder="name@example.com" />
                                <label htmlFor="email" className="px-4">Email address</label>
                            </div>
                            <div className="form-floating mb-4">
                                <input type="password" className="form-control rounded-pill px-4" id="password" placeholder="Password" />
                                <label htmlFor="password" className="px-4">Password</label>
                            </div>

                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <div className="form-check ms-2">
                                    <input className="form-check-input" type="checkbox" id="rememberMe" />
                                    <label className="form-check-label small" htmlFor="rememberMe">
                                        Remember me
                                    </label>
                                </div>
                                <Link to="/pages/forgot-password" className="text-decoration-none small fw-bold">Forgot password?</Link>
                            </div>

                            <div className="d-grid mb-4">
                                <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-sm">
                                    Sign In <i className="bi bi-arrow-right ms-2"></i>
                                </button>
                            </div>

                            <div className="text-center">
                                <p className="text-muted small mb-0">
                                    Don't have an account? <Link to="/pages/signup" className="text-decoration-none fw-bold">Create Account</Link>
                                </p>
                            </div>
                        </form>

                        <div className="mt-5 text-center text-muted small">
                            &copy; 2024 Excellence Academy. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
