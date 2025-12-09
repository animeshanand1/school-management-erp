import React, { useState } from 'react';

const TeacherProfile = () => {
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <div className="container-fluid">
            <h2 className="mb-4">Teacher Profile</h2>
            <div className="row">
                <div className="col-md-4">
                    <div className="card mb-4">
                        <div className="card-body text-center">
                            <div className="bg-secondary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '100px', height: '100px' }}>
                                <i className="bi bi-person fs-1 text-white"></i>
                            </div>
                            <h5 className="card-title">Sarah Wilson</h5>
                            <p className="text-muted">Mathematics Teacher</p>
                            <div className="d-grid gap-2">
                                <button className="btn btn-primary">Send Message</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-8">
                    <div className="card">
                        <div className="card-header">
                            <ul className="nav nav-tabs card-header-tabs">
                                <li className="nav-item">
                                    <button
                                        className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('overview')}
                                    >
                                        Overview
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link ${activeTab === 'schedule' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('schedule')}
                                    >
                                        Schedule
                                    </button>
                                </li>
                            </ul>
                        </div>
                        <div className="card-body">
                            {activeTab === 'overview' && (
                                <div>
                                    <h5 className="mb-3">About</h5>
                                    <p>Experienced Mathematics teacher with over 10 years of experience in secondary education.</p>

                                    <h5 className="mb-3 mt-4">Details</h5>
                                    <div className="row">
                                        <div className="col-sm-3 text-muted">Full Name</div>
                                        <div className="col-sm-9">Sarah Wilson</div>
                                    </div>
                                    <hr />
                                    <div className="row">
                                        <div className="col-sm-3 text-muted">Email</div>
                                        <div className="col-sm-9">sarah.w@school.com</div>
                                    </div>
                                    <hr />
                                    <div className="row">
                                        <div className="col-sm-3 text-muted">Phone</div>
                                        <div className="col-sm-9">+1 234 567 890</div>
                                    </div>
                                </div>
                            )}
                            {activeTab === 'schedule' && (
                                <div>
                                    <h5 className="mb-3">Weekly Schedule</h5>
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th>Day</th>
                                                <th>Period 1</th>
                                                <th>Period 2</th>
                                                <th>Period 3</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Monday</td>
                                                <td>Class 10-A</td>
                                                <td>Free</td>
                                                <td>Class 9-B</td>
                                            </tr>
                                            <tr>
                                                <td>Tuesday</td>
                                                <td>Class 9-B</td>
                                                <td>Class 10-A</td>
                                                <td>Free</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherProfile;
