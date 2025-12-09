import React from 'react';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
    return (
        <div className="container-fluid vh-100">
            <div className="row h-100 g-0">
                {/* Left Side - Branding & Visuals */}
                <div className="col-lg-6 d-none d-lg-flex flex-column align-items-center justify-content-center bg-primary text-white p-5 position-relative overflow-hidden">
                    <div className="position-absolute top-0 start-0 w-100 h-100" style={{
                        background: 'linear-gradient(135deg, #198754 0%, #157347 100%)', // Green gradient for distinction
                        opacity: 0.9
                    }}></div>

                    {/* Decorative Circles */}
                    <div className="position-absolute rounded-circle bg-white opacity-10" style={{ width: '350px', height: '350px', bottom: '-50px', left: '-50px' }}></div>
                    <div className="position-absolute rounded-circle bg-white opacity-10" style={{ width: '180px', height: '180px', top: '15%', right: '10%' }}></div>

                    <div className="position-relative z-1 text-center">
                        <div className="mb-4">
                            <i className="bi bi-shield-lock-fill display-1"></i>
                        </div>
                        <h1 className="display-4 fw-bold mb-3">Account Recovery</h1>
                        <p className="lead mb-4 opacity-75">Securely reset your password.</p>
                        <p className="opacity-75" style={{ maxWidth: '500px' }}>
                            Don't worry, it happens to the best of us. Enter your email address and we'll send you a link to reset your password.
                        </p>
                    </div>
                </div>

                {/* Right Side - Forgot Password Form */}
                <div className="col-lg-6 d-flex align-items-center justify-content-center bg-body p-5">
                    <div style={{ maxWidth: '450px', width: '100%' }}>
                        <div className="text-center mb-5">
                            <h2 className="fw-bold text-primary mb-2">Forgot Password?</h2>
                            <p className="text-muted">Enter your email to receive reset instructions.</p>
                        </div>

                        <form>
                            <div className="form-floating mb-4">
                                <input type="email" className="form-control rounded-pill px-4" id="email" placeholder="name@example.com" />
                                <label htmlFor="email" className="px-4">Email address</label>
                            </div>

                            <div className="d-grid mb-4">
                                <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-sm">
                                    Send Reset Link <i className="bi bi-envelope-paper ms-2"></i>
                                </button>
                            </div>

                            <div className="text-center">
                                <p className="text-muted small mb-0">
                                    Remember your password? <Link to="/pages/login" className="text-decoration-none fw-bold">Back to Login</Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
