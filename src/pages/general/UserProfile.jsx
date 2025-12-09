import React, { useState } from 'react';

const UserProfile = () => {
    const [activeTab, setActiveTab] = useState('personal');

    const user = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        role: 'Admin',
        avatar: 'https://github.com/mdo.png',
        phone: '+1 (555) 123-4567',
        location: 'New York, USA',
        joinDate: 'January 15, 2023',
        department: 'Administration',
        bio: 'Senior School Administrator'
    };

    return (
        <div className="container-fluid py-4">
            <div className="row mb-4">
                <div className="col">
                    <h2 className="fw-bold text-gradient">My Profile</h2>
                    <p className="text-muted">Manage your personal information and account settings.</p>
                </div>
            </div>

            <div className="row">
                {/* Left Column - Profile Card */}
                <div className="col-lg-4 mb-4">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body text-center p-5">
                            <div className="position-relative d-inline-block mb-4">
                                <img
                                    src={user.avatar}
                                    alt={user.name}
                                    className="rounded-circle shadow"
                                    width="150"
                                    height="150"
                                    style={{ objectFit: 'cover', border: '4px solid white' }}
                                />
                                <span className="position-absolute bottom-0 end-0 p-2 bg-success border border-light rounded-circle">
                                    <span className="visually-hidden">Online</span>
                                </span>
                            </div>
                            <h3 className="fw-bold mb-1">{user.name}</h3>
                            <p className="text-muted mb-3">{user.role}</p>

                            <div className="d-flex justify-content-center gap-2 mb-4">
                                <button className="btn btn-primary px-4 rounded-pill">Edit Profile</button>
                                <button className="btn btn-outline-dark px-3 rounded-pill">
                                    <i className="bi bi-gear"></i>
                                </button>
                            </div>

                            <hr className="my-4" />

                            <div className="text-start">
                                <div className="mb-3">
                                    <small className="text-muted d-block uppercase fs-7 fw-bold mb-1">EMAIL</small>
                                    <div className="d-flex align-items-center">
                                        <i className="bi bi-envelope me-2 text-primary"></i>
                                        {user.email}
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <small className="text-muted d-block uppercase fs-7 fw-bold mb-1">PHONE</small>
                                    <div className="d-flex align-items-center">
                                        <i className="bi bi-telephone me-2 text-primary"></i>
                                        {user.phone}
                                    </div>
                                </div>
                                <div>
                                    <small className="text-muted d-block uppercase fs-7 fw-bold mb-1">DEPARTMENT</small>
                                    <div className="d-flex align-items-center">
                                        <i className="bi bi-building me-2 text-primary"></i>
                                        {user.department}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Details Tabs */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm rounded-4">
                        <div className="card-header bg-transparent border-0 p-4 pb-0">
                            <ul className="nav nav-tabs card-header-tabs" role="tablist">
                                <li className="nav-item">
                                    <button
                                        className={`nav-link ${activeTab === 'personal' ? 'active fw-bold' : 'text-muted'}`}
                                        onClick={() => setActiveTab('personal')}
                                    >
                                        Personal Info
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link ${activeTab === 'security' ? 'active fw-bold' : 'text-muted'}`}
                                        onClick={() => setActiveTab('security')}
                                    >
                                        Security
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link ${activeTab === 'notifications' ? 'active fw-bold' : 'text-muted'}`}
                                        onClick={() => setActiveTab('notifications')}
                                    >
                                        Notifications
                                    </button>
                                </li>
                            </ul>
                        </div>

                        <div className="card-body p-4">
                            {activeTab === 'personal' && (
                                <div className="fade-in">
                                    <h5 className="mb-4 fw-bold">User Information</h5>
                                    <form>
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <label className="form-label text-muted">Full Name</label>
                                                <input type="text" className="form-control" defaultValue={user.name} />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label text-muted">Role</label>
                                                <input type="text" className="form-control" defaultValue={user.role} readOnly />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label text-muted">Email Address</label>
                                                <input type="email" className="form-control" defaultValue={user.email} />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label text-muted">Phone Number</label>
                                                <input type="tel" className="form-control" defaultValue={user.phone} />
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label text-muted">Bio</label>
                                                <textarea className="form-control" rows="4" defaultValue={user.bio}></textarea>
                                            </div>
                                            <div className="col-12 text-end mt-4">
                                                <button type="submit" className="btn btn-primary px-4">Save Changes</button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {activeTab === 'security' && (
                                <div className="fade-in">
                                    <h5 className="mb-4 fw-bold">Change Password</h5>
                                    <form>
                                        <div className="mb-3">
                                            <label className="form-label text-muted">Current Password</label>
                                            <input type="password" className="form-control" />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label text-muted">New Password</label>
                                            <input type="password" className="form-control" />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label text-muted">Confirm New Password</label>
                                            <input type="password" className="form-control" />
                                        </div>
                                        <div className="text-end mt-4">
                                            <button type="submit" className="btn btn-danger px-4">Update Password</button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {activeTab === 'notifications' && (
                                <div className="fade-in">
                                    <h5 className="mb-4 fw-bold">Notification Preferences</h5>
                                    <div className="d-flex flex-column gap-3">
                                        <div className="d-flex justify-content-between align-items-center p-3 border rounded-3">
                                            <div>
                                                <h6 className="mb-0">Email Notifications</h6>
                                                <small className="text-muted">Receive updates via email</small>
                                            </div>
                                            <div className="form-check form-switch">
                                                <input className="form-check-input" type="checkbox" defaultChecked />
                                            </div>
                                        </div>
                                        <div className="d-flex justify-content-between align-items-center p-3 border rounded-3">
                                            <div>
                                                <h6 className="mb-0">Push Notifications</h6>
                                                <small className="text-muted">Receive updates on your device</small>
                                            </div>
                                            <div className="form-check form-switch">
                                                <input className="form-check-input" type="checkbox" />
                                            </div>
                                        </div>
                                        <div className="d-flex justify-content-between align-items-center p-3 border rounded-3">
                                            <div>
                                                <h6 className="mb-0">Monthly Reports</h6>
                                                <small className="text-muted">Receive monthly usage reports</small>
                                            </div>
                                            <div className="form-check form-switch">
                                                <input className="form-check-input" type="checkbox" defaultChecked />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
