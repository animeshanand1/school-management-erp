import React, { useState } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';

const ParentDashboard = () => {
    const [selectedChild, setSelectedChild] = useState('Alex');

    // Mock Data
    const children = [
        { id: 1, name: 'Alex Johnson', grade: 'Class 10-A', img: 'https://github.com/mdo.png' },
        { id: 2, name: 'Sarah Johnson', grade: 'Class 6-B', img: 'https://github.com/mdo.png' }
    ];

    const performanceData = [
        { subject: 'Math', score: 85, fullMark: 100 },
        { subject: 'Science', score: 92, fullMark: 100 },
        { subject: 'English', score: 78, fullMark: 100 },
        { subject: 'History', score: 88, fullMark: 100 },
        { subject: 'Art', score: 95, fullMark: 100 },
    ];

    const attendanceData = [
        { name: 'Present', value: 85 },
        { name: 'Absent', value: 5 },
        { name: 'Late', value: 10 },
    ];
    const ATTENDANCE_COLORS = ['#1cc88a', '#e74a3b', '#f6c23e'];

    const fees = [
        { id: 101, title: 'Tuition Fee (Dec)', amount: '$450', status: 'Pending', date: 'Due: 15 Dec 2023' },
        { id: 102, title: 'Bus Fee (Dec)', amount: '$120', status: 'Paid', date: 'Paid: 01 Dec 2023' },
        { id: 103, title: 'Annual Sports Fee', amount: '$50', status: 'Paid', date: 'Paid: 15 Nov 2023' },
    ];

    const notices = [
        { title: 'Winter Uniform Mandatory', date: 'Yesterday', type: 'General' },
        { title: 'PTM Scheduled', date: '2 days ago', type: 'Urgent' },
    ];

    const StatCard = ({ title, value, icon, color, action }) => (
        <div className="col-md-3 mb-4">
            <div className="card border-0 shadow-sm h-100 overflow-hidden" style={{ borderRadius: '15px' }}>
                <div className="card-body position-relative">
                    <div className={`position-absolute top-0 end-0 p-3 opacity-25 text-${color}`}>
                        <i className={`bi ${icon}`} style={{ fontSize: '4rem', transform: 'rotate(-15deg)' }}></i>
                    </div>
                    <div className="d-flex flex-column justify-content-between h-100">
                        <div>
                            <h6 className="text-muted text-uppercase mb-2 fw-bold" style={{ fontSize: '0.8rem' }}>{title}</h6>
                            <h2 className="mb-0 fw-bold display-6">{value}</h2>
                        </div>
                        {action && (
                            <div className="mt-3">
                                {action}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            {/* Header Section */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5">
                <div className="mb-3 mb-md-0">
                    <h1 className="fw-bold mb-1" style={{ background: 'linear-gradient(45deg, #f6d365, #fda085)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Welcome, Mr. Johnson
                    </h1>
                    <p className="text-muted mb-0">Here's an overview of your children's progress.</p>
                </div>
                <div className="d-flex gap-3 align-items-center">
                    <div className="dropdown">
                        <button className="btn btn-white shadow-sm rounded-pill px-4 dropdown-toggle d-flex align-items-center gap-2" type="button" data-bs-toggle="dropdown">
                            <img src={children.find(c => c.name.includes(selectedChild))?.img || 'https://github.com/mdo.png'} className="rounded-circle" width="30" height="30" alt="" />
                            <span>{selectedChild}</span>
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-3 mt-2">
                            {children.map(child => (
                                <li key={child.id}>
                                    <button className="dropdown-item py-2" onClick={() => setSelectedChild(child.name.split(' ')[0])}>
                                        {child.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <button className="btn btn-light shadow-sm rounded-circle p-2" style={{ width: '45px', height: '45px' }}>
                        <i className="bi bi-bell text-muted"></i>
                    </button>
                </div>
            </div>

            {/* Stats Row */}
            <div className="row mb-4">
                <StatCard
                    title="Fees Due"
                    value="$450"
                    icon="bi-cash-coin"
                    color="danger"
                    action={<button className="btn btn-sm btn-danger rounded-pill px-3">Pay Now</button>}
                />
                <StatCard
                    title="Attendance"
                    value="95%"
                    icon="bi-calendar-check"
                    color="success"
                    action={<span className="badge bg-success bg-opacity-10 text-success rounded-pill">Excellent</span>}
                />
                <StatCard
                    title="Next Exam"
                    value="12 Dec"
                    icon="bi-journal-bookmark-fill"
                    color="primary"
                    action={<small className="text-muted">Math Mid-Term</small>}
                />
                <StatCard
                    title="Messages"
                    value="3"
                    icon="bi-chat-dots-fill"
                    color="info"
                    action={<button className="btn btn-sm btn-outline-info rounded-pill px-3">View</button>}
                />
            </div>

            <div className="row">
                {/* Main Content Column */}
                <div className="col-lg-8">
                    {/* Academic Performance Chart */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '20px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                            <h5 className="fw-bold mb-0">Academic Performance</h5>
                            <select className="form-select form-select-sm w-auto border-0 bg-body-tertiary rounded-pill px-3">
                                <option>Mid-Term</option>
                                <option>Finals</option>
                            </select>
                        </div>
                        <div className="card-body px-4 pb-4">
                            <div style={{ height: '300px', width: '100%' }}>
                                <ResponsiveContainer>
                                    <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                                        <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#858796' }} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#858796' }} />
                                        <Tooltip
                                            cursor={{ fill: 'transparent' }}
                                            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        />
                                        <Bar dataKey="score" fill="#4e73df" radius={[10, 10, 0, 0]} barSize={40} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* Fee History */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '20px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Fee Payment Status</h5>
                        </div>
                        <div className="card-body p-4">
                            <div className="d-flex flex-column gap-3">
                                {fees.map((fee) => (
                                    <div key={fee.id} className="d-flex align-items-center justify-content-between p-3 rounded-3 bg-body-tertiary">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className={`p-2 rounded-circle ${fee.status === 'Paid' ? 'bg-success text-success' : 'bg-danger text-danger'} bg-opacity-10`}>
                                                <i className={`bi ${fee.status === 'Paid' ? 'bi-check-lg' : 'bi-exclamation-lg'} fs-5`}></i>
                                            </div>
                                            <div>
                                                <h6 className="fw-bold mb-1">{fee.title}</h6>
                                                <small className="text-muted">{fee.date}</small>
                                            </div>
                                        </div>
                                        <div className="text-end">
                                            <div className="fw-bold">{fee.amount}</div>
                                            <span className={`badge ${fee.status === 'Paid' ? 'bg-success' : 'bg-danger'} bg-opacity-10 text-${fee.status === 'Paid' ? 'success' : 'danger'} rounded-pill`}>
                                                {fee.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Column */}
                <div className="col-lg-4">
                    {/* Attendance Pie Chart */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '20px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Attendance Overview</h5>
                        </div>
                        <div className="card-body p-4 d-flex flex-column align-items-center">
                            <div style={{ height: '200px', width: '100%' }}>
                                <ResponsiveContainer>
                                    <PieChart>
                                        <Pie
                                            data={attendanceData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {attendanceData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={ATTENDANCE_COLORS[index % ATTENDANCE_COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="d-flex justify-content-center gap-3 mt-3">
                                {attendanceData.map((entry, index) => (
                                    <div key={index} className="d-flex align-items-center gap-1">
                                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: ATTENDANCE_COLORS[index] }}></div>
                                        <small className="text-muted">{entry.name}</small>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quick Notices */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '20px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Recent Notices</h5>
                        </div>
                        <div className="card-body p-4">
                            <div className="d-flex flex-column gap-3">
                                {notices.map((notice, index) => (
                                    <div key={index} className="d-flex align-items-start p-3 rounded-3 bg-body-tertiary">
                                        <div className="me-3 mt-1">
                                            <i className="bi bi-bell-fill text-primary fs-5"></i>
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1">{notice.title}</h6>
                                            <div className="d-flex align-items-center gap-2">
                                                <span className="badge bg-secondary bg-opacity-10 text-secondary rounded-pill" style={{ fontSize: '0.7rem' }}>{notice.type}</span>
                                                <small className="text-muted">{notice.date}</small>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="btn btn-light w-100 mt-3 rounded-pill text-primary fw-bold">View All Notices</button>
                        </div>
                    </div>

                    {/* Teacher Contact */}
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-3">Class Teacher</h5>
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <img src="https://github.com/mdo.png" alt="Teacher" className="rounded-circle" width="50" height="50" />
                                <div>
                                    <h6 className="fw-bold mb-0">Mrs. Sarah Smith</h6>
                                    <small className="text-muted">Class 10-A</small>
                                </div>
                            </div>
                            <div className="d-grid gap-2">
                                <button className="btn btn-outline-primary rounded-pill btn-sm">
                                    <i className="bi bi-envelope me-2"></i>Message
                                </button>
                                <button className="btn btn-outline-success rounded-pill btn-sm">
                                    <i className="bi bi-calendar-event me-2"></i>Request Meeting
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ParentDashboard;
