import React, { useState } from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const StudentProfile = () => {
    const [activeTab, setActiveTab] = useState('overview');

    // Mock Data
    const student = {
        name: 'Alex Johnson',
        id: 'ST-2023-001',
        class: '10',
        section: 'A',
        roll: 15,
        dob: '15 May 2008',
        bloodGroup: 'O+',
        address: '123, Maple Avenue, Springfield',
        phone: '+1 234 567 8900',
        email: 'alex.j@school.com',
        father: 'Robert Johnson',
        mother: 'Sarah Johnson',
        admissionDate: '01 April 2020',
        status: 'Active',
        avatar: 'https://github.com/mdo.png'
    };

    const performanceData = [
        { exam: 'Unit 1', score: 85 },
        { exam: 'Mid-Term', score: 88 },
        { exam: 'Unit 2', score: 92 },
        { exam: 'Finals', score: 90 },
    ];

    const fees = [
        { id: 1, title: 'Annual Fee', amount: '$1200', date: '10 Apr 2023', status: 'Paid' },
        { id: 2, title: 'Tuition Fee (Q1)', amount: '$450', date: '15 May 2023', status: 'Paid' },
        { id: 3, title: 'Tuition Fee (Q2)', amount: '$450', date: '15 Aug 2023', status: 'Pending' },
    ];

    const TabButton = ({ id, label, icon }) => (
        <button
            className={`nav-link d-flex align-items-center gap-2 ${activeTab === id ? 'active fw-bold' : ''}`}
            onClick={() => setActiveTab(id)}
            style={{
                border: 'none',
                background: 'transparent',
                color: activeTab === id ? 'var(--bs-primary)' : 'var(--bs-secondary)',
                borderBottom: activeTab === id ? '3px solid var(--bs-primary)' : '3px solid transparent',
                borderRadius: 0,
                padding: '1rem 1.5rem'
            }}
        >
            <i className={`bi ${icon}`}></i> {label}
        </button>
    );

    const InfoRow = ({ label, value }) => (
        <div className="col-md-6 mb-3">
            <small className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.75rem' }}>{label}</small>
            <div className="fw-medium fs-6">{value}</div>
        </div>
    );

    return (
        <div className="container-fluid p-0" style={{ background: 'var(--bs-body-bg)', minHeight: '100vh' }}>
            {/* Profile Header */}
            <div className="position-relative mb-5">
                <div style={{ height: '200px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}></div>
                <div className="container-fluid px-4">
                    <div className="row align-items-end" style={{ marginTop: '-80px' }}>
                        <div className="col-auto">
                            <div className="position-relative">
                                <img
                                    src={student.avatar}
                                    alt="Profile"
                                    className="rounded-circle border border-4 border-white shadow"
                                    style={{ width: '160px', height: '160px', objectFit: 'cover' }}
                                />
                                <span className="position-absolute bottom-0 end-0 p-3 bg-success border border-4 border-white rounded-circle"></span>
                            </div>
                        </div>
                        <div className="col pb-3">
                            <h2 className="fw-bold mb-1 text-white text-shadow">{student.name}</h2>
                            <div className="d-flex gap-3 text-white-50">
                                <span><i className="bi bi-person-badge me-1"></i>{student.id}</span>
                                <span><i className="bi bi-mortarboard me-1"></i>Class {student.class}-{student.section}</span>
                                <span><i className="bi bi-geo-alt me-1"></i>Roll No: {student.roll}</span>
                            </div>
                        </div>
                        <div className="col-auto pb-3 d-flex gap-2">
                            <button className="btn btn-light shadow-sm"><i className="bi bi-envelope me-2"></i>Message</button>
                            <button className="btn btn-primary shadow-sm"><i className="bi bi-pencil me-2"></i>Edit Profile</button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-fluid px-4">
                {/* Navigation Tabs */}
                <div className="card shadow-sm border-0 mb-4" style={{ borderRadius: '15px' }}>
                    <div className="card-body p-0">
                        <nav className="nav">
                            <TabButton id="overview" label="Overview" icon="bi-grid" />
                            <TabButton id="personal" label="Personal Details" icon="bi-person" />
                            <TabButton id="academic" label="Academic" icon="bi-book" />
                            <TabButton id="fees" label="Fees & Payments" icon="bi-wallet2" />
                        </nav>
                    </div>
                </div>

                <div className="row">
                    {/* Left Column - Quick Stats */}
                    <div className="col-lg-4 mb-4">
                        <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                            <div className="card-body p-4">
                                <h6 className="fw-bold mb-4">Performance Overview</h6>
                                <div style={{ height: '200px', width: '100%' }}>
                                    <ResponsiveContainer>
                                        <LineChart data={performanceData}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                                            <XAxis dataKey="exam" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                                            <YAxis axisLine={false} tickLine={false} hide />
                                            <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                            <Line type="monotone" dataKey="score" stroke="#4e73df" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="row text-center mt-3">
                                    <div className="col-4">
                                        <h5 className="fw-bold mb-0 text-primary">92%</h5>
                                        <small className="text-muted">Attendance</small>
                                    </div>
                                    <div className="col-4 border-start border-end">
                                        <h5 className="fw-bold mb-0 text-success">A+</h5>
                                        <small className="text-muted">Grade</small>
                                    </div>
                                    <div className="col-4">
                                        <h5 className="fw-bold mb-0 text-info">15</h5>
                                        <small className="text-muted">Rank</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                            <div className="card-body p-4">
                                <h6 className="fw-bold mb-3">Contact Information</h6>
                                <div className="d-flex flex-column gap-3">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="bg-light p-2 rounded-circle text-primary"><i className="bi bi-telephone"></i></div>
                                        <div>
                                            <small className="text-muted d-block">Phone</small>
                                            <span className="fw-medium">{student.phone}</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="bg-light p-2 rounded-circle text-primary"><i className="bi bi-envelope"></i></div>
                                        <div>
                                            <small className="text-muted d-block">Email</small>
                                            <span className="fw-medium">{student.email}</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="bg-light p-2 rounded-circle text-primary"><i className="bi bi-geo-alt"></i></div>
                                        <div>
                                            <small className="text-muted d-block">Address</small>
                                            <span className="fw-medium">{student.address}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Main Content */}
                    <div className="col-lg-8">
                        {activeTab === 'overview' && (
                            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                                <div className="card-header bg-transparent border-0 pt-4 px-4">
                                    <h5 className="fw-bold mb-0">About Student</h5>
                                </div>
                                <div className="card-body p-4">
                                    <p className="text-muted mb-4">
                                        Alex is a diligent student with a strong interest in Mathematics and Science. He actively participates in school debates and sports activities. He has consistently maintained good grades and demonstrates excellent leadership qualities as the Class Monitor.
                                    </p>
                                    <h6 className="fw-bold mb-3">Basic Details</h6>
                                    <div className="row g-3">
                                        <InfoRow label="Full Name" value={student.name} />
                                        <InfoRow label="Admission No" value={student.id} />
                                        <InfoRow label="Date of Admission" value={student.admissionDate} />
                                        <InfoRow label="Class & Section" value={`${student.class} - ${student.section}`} />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'personal' && (
                            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                                <div className="card-header bg-transparent border-0 pt-4 px-4">
                                    <h5 className="fw-bold mb-0">Personal Details</h5>
                                </div>
                                <div className="card-body p-4">
                                    <div className="row g-4">
                                        <InfoRow label="Date of Birth" value={student.dob} />
                                        <InfoRow label="Blood Group" value={student.bloodGroup} />
                                        <InfoRow label="Father's Name" value={student.father} />
                                        <InfoRow label="Mother's Name" value={student.mother} />
                                        <InfoRow label="Nationality" value="American" />
                                        <InfoRow label="Religion" value="Christian" />
                                        <InfoRow label="Category" value="General" />
                                        <InfoRow label="Emergency Contact" value="+1 987 654 3210" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'academic' && (
                            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                                <div className="card-header bg-transparent border-0 pt-4 px-4">
                                    <h5 className="fw-bold mb-0">Academic Information</h5>
                                </div>
                                <div className="card-body p-4">
                                    <div className="table-responsive">
                                        <table className="table table-hover">
                                            <thead className="bg-light">
                                                <tr>
                                                    <th className="border-0 rounded-start">Subject</th>
                                                    <th className="border-0">Teacher</th>
                                                    <th className="border-0">Weekly Classes</th>
                                                    <th className="border-0 rounded-end text-end">Performance</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>Mathematics</td>
                                                    <td>Mr. Anderson</td>
                                                    <td>5</td>
                                                    <td className="text-end"><span className="badge bg-success bg-opacity-10 text-success">Excellent</span></td>
                                                </tr>
                                                <tr>
                                                    <td>Science</td>
                                                    <td>Mrs. Roberts</td>
                                                    <td>4</td>
                                                    <td className="text-end"><span className="badge bg-primary bg-opacity-10 text-primary">Good</span></td>
                                                </tr>
                                                <tr>
                                                    <td>English</td>
                                                    <td>Ms. Clark</td>
                                                    <td>4</td>
                                                    <td className="text-end"><span className="badge bg-info bg-opacity-10 text-info">Average</span></td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'fees' && (
                            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                                <div className="card-header bg-transparent border-0 pt-4 px-4">
                                    <h5 className="fw-bold mb-0">Fee History</h5>
                                </div>
                                <div className="card-body p-4">
                                    <div className="d-flex flex-column gap-3">
                                        {fees.map((fee) => (
                                            <div key={fee.id} className="d-flex align-items-center justify-content-between p-3 rounded-3 bg-body-tertiary border">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className={`p-2 rounded-circle ${fee.status === 'Paid' ? 'bg-success text-success' : 'bg-warning text-warning'} bg-opacity-10`}>
                                                        <i className={`bi ${fee.status === 'Paid' ? 'bi-check-lg' : 'bi-clock-history'} fs-5`}></i>
                                                    </div>
                                                    <div>
                                                        <h6 className="fw-bold mb-1">{fee.title}</h6>
                                                        <small className="text-muted">{fee.date}</small>
                                                    </div>
                                                </div>
                                                <div className="text-end">
                                                    <div className="fw-bold">{fee.amount}</div>
                                                    <span className={`badge ${fee.status === 'Paid' ? 'bg-success' : 'bg-warning'} bg-opacity-10 text-${fee.status === 'Paid' ? 'success' : 'warning'} rounded-pill`}>
                                                        {fee.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;
