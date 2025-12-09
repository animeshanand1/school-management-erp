import React from 'react';
import { Link } from 'react-router-dom';

const ErrorPage = () => {
    return (
        <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
            <div className="text-center">
                <h1 className="display-1 fw-bold text-danger">500</h1>
                <p className="fs-3"> <span className="text-danger">Error!</span> Something went wrong.</p>
                <p className="lead">
                    We're working on fixing the problem. Please try again later.
                </p>
                <Link to="/" className="btn btn-primary">Go Home</Link>
            </div>
        </div>
    );
};

export default ErrorPage;
