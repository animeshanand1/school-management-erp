import React from 'react';
import { Link } from 'react-router-dom';

const Signup = () => {
    return (
        <div className="container-fluid vh-100">
            <div className="row h-100 g-0">
                {/* Left Side - Branding & Visuals */}
                <div className="col-lg-6 d-none d-lg-flex flex-column align-items-center justify-content-center bg-primary text-white p-5 position-relative overflow-hidden">
                    <div className="position-absolute top-0 start-0 w-100 h-100" style={{
                        background: 'linear-gradient(135deg, #6610f2 0%, #520dc2 100%)', // Different gradient (Purple/Indigo)
                        opacity: 0.9
                    }}></div>

                    {/* Decorative Circles */}
                    <div className="position-absolute rounded-circle bg-white opacity-10" style={{ width: '400px', height: '400px', top: '-100px', right: '-100px' }}></div>
                    <div className="position-absolute rounded-circle bg-white opacity-10" style={{ width: '150px', height: '150px', bottom: '15%', left: '10%' }}></div>

                    <div className="position-relative z-1 text-center">
                        <div className="mb-4">
                            <i className="bi bi-person-plus-fill display-1"></i>
                        </div>
                        <h1 className="display-4 fw-bold mb-3">Join Our Community</h1>
                        <p className="lead mb-4 opacity-75">Start your journey with Excellence Academy.</p>
                        <p className="opacity-75" style={{ maxWidth: '500px' }}>
                            Create an account to access student records, manage classes, track attendance, and collaborate with teachers and parents.
                        </p>
                    </div>
                </div>

                {/* Right Side - Signup Form */}
                <div className="col-lg-6 d-flex align-items-center justify-content-center bg-body p-5">
                    <div style={{ maxWidth: '500px', width: '100%' }}>
                        <div className="text-center mb-5">
                            <h2 className="fw-bold text-primary mb-2">Create Account</h2>
                            <p className="text-muted">Fill in the details below to get started.</p>
                        </div>

                        <form>
                            <div className="row g-3 mb-3">
                                <div className="col-md-6">
                                    <div className="form-floating">
                                        <input type="text" className="form-control rounded-pill px-4" id="firstName" placeholder="First Name" />
                                        <label htmlFor="firstName" className="px-4">First Name</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-floating">
                                        <input type="text" className="form-control rounded-pill px-4" id="lastName" placeholder="Last Name" />
                                        <label htmlFor="lastName" className="px-4">Last Name</label>
                                    </div>
                                </div>
                            </div>

                            <div className="form-floating mb-3">
                                <input type="email" className="form-control rounded-pill px-4" id="email" placeholder="name@example.com" />
                                <label htmlFor="email" className="px-4">Email address</label>
                            </div>

                            <div className="row g-3 mb-4">
                                <div className="col-md-6">
                                    <div className="form-floating">
                                        <input type="password" className="form-control rounded-pill px-4" id="password" placeholder="Password" />
                                        <label htmlFor="password" className="px-4">Password</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-floating">
                                        <input type="password" className="form-control rounded-pill px-4" id="confirmPassword" placeholder="Confirm Password" />
                                        <label htmlFor="confirmPassword" className="px-4">Confirm Password</label>
                                    </div>
                                </div>
                            </div>

                            <div className="form-check mb-4 ms-2">
                                <input className="form-check-input" type="checkbox" id="terms" />
                                <label className="form-check-label small text-muted" htmlFor="terms">
                                    I agree to the <a href="#" className="text-decoration-none fw-bold">Terms of Service</a> and <a href="#" className="text-decoration-none fw-bold">Privacy Policy</a>
                                </label>
                            </div>

                            <div className="d-grid mb-4">
                                <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-sm">
                                    Sign Up <i className="bi bi-person-check ms-2"></i>
                                </button>
                            </div>

                            <div className="text-center">
                                <p className="text-muted small mb-0">
                                    Already have an account? <Link to="/pages/login" className="text-decoration-none fw-bold">Sign In</Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
