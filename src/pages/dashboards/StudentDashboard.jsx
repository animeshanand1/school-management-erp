import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';

const StudentDashboard = () => {
    // Mock Data
    const performanceData = [
        { subject: 'Math', score: 85 },
        { subject: 'Sci', score: 92 },
        { subject: 'Eng', score: 78 },
        { subject: 'Hist', score: 88 },
        { subject: 'Art', score: 95 },
        { subject: 'PE', score: 90 },
    ];

    const scheduleData = [
        { time: '09:00 AM', subject: 'Mathematics', room: 'Room 101', teacher: 'Mr. Anderson', color: 'primary' },
        { time: '10:30 AM', subject: 'Physics', room: 'Lab 2', teacher: 'Mrs. Smith', color: 'success' },
        { time: '01:00 PM', subject: 'English', room: 'Room 204', teacher: 'Ms. Johnson', color: 'info' },
        { time: '02:30 PM', subject: 'History', room: 'Room 305', teacher: 'Mr. Brown', color: 'warning' },
    ];

    const assignments = [
        { title: 'Algebra Worksheet', subject: 'Mathematics', due: 'Tomorrow', status: 'Pending', color: 'danger' },
        { title: 'Physics Lab Report', subject: 'Physics', due: 'Fri, 12th Dec', status: 'In Progress', color: 'warning' },
        { title: 'Essay on Shakespeare', subject: 'English', due: 'Mon, 15th Dec', status: 'Completed', color: 'success' },
    ];

    const StatCard = ({ title, value, icon, color, subtext }) => (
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
                        <div className="mt-3">
                            <small className={`text-${color} fw-bold`}>{subtext}</small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            {/* Header Section */}
            <div className="d-flex justify-content-between align-items-center mb-5">
                <div>
                    <h1 className="fw-bold mb-1" style={{ background: 'linear-gradient(45deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Welcome Back, Alex!
                    </h1>
                    <p className="text-muted mb-0">You have 2 assignments due soon. Keep up the good work!</p>
                </div>
                <div className="d-flex gap-3">
                    <button className="btn btn-light shadow-sm rounded-circle p-2" style={{ width: '45px', height: '45px' }}>
                        <i className="bi bi-bell text-muted"></i>
                    </button>
                    <div className="d-flex align-items-center gap-2 bg-body-tertiary shadow-sm rounded-pill px-3 py-1">
                        <div className="bg-success rounded-circle" style={{ width: '10px', height: '10px' }}></div>
                        <span className="fw-bold text-body small">Online</span>
                    </div>
                </div>
            </div>

            {/* Stats Row */}
            <div className="row mb-4">
                <StatCard
                    title="Attendance"
                    value="92%"
                    icon="bi-calendar-check-fill"
                    color="primary"
                    subtext="Great attendance!"
                />
                <StatCard
                    title="Assignments"
                    value="12"
                    icon="bi-journal-text"
                    color="warning"
                    subtext="2 Pending"
                />
                <StatCard
                    title="Average Grade"
                    value="A-"
                    icon="bi-award-fill"
                    color="success"
                    subtext="Top 10% of class"
                />
                <StatCard
                    title="Library Books"
                    value="1"
                    icon="bi-book-fill"
                    color="info"
                    subtext="Due in 3 days"
                />
            </div>

            <div className="row">
                {/* Main Content Column */}
                <div className="col-lg-8">
                    {/* Performance Chart */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '20px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Academic Performance</h5>
                        </div>
                        <div className="card-body px-4 pb-4">
                            <div style={{ height: '300px', width: '100%' }}>
                                <ResponsiveContainer>
                                    <AreaChart data={performanceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#667eea" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#667eea" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#858796' }} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#858796' }} />
                                        <CartesianGrid vertical={false} stroke="#e0e0e0" strokeDasharray="3 3" />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        />
                                        <Area type="monotone" dataKey="score" stroke="#667eea" fillOpacity={1} fill="url(#colorScore)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* Assignments List */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '20px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                            <h5 className="fw-bold mb-0">Upcoming Assignments</h5>
                            <button className="btn btn-sm btn-light rounded-pill px-3">View All</button>
                        </div>
                        <div className="card-body p-4">
                            <div className="table-responsive">
                                <table className="table table-borderless align-middle">
                                    <thead className="text-muted small text-uppercase">
                                        <tr>
                                            <th scope="col">Assignment</th>
                                            <th scope="col">Subject</th>
                                            <th scope="col">Due Date</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {assignments.map((assignment, index) => (
                                            <tr key={index} className="border-bottom">
                                                <td className="fw-bold py-3">{assignment.title}</td>
                                                <td className="text-muted">{assignment.subject}</td>
                                                <td className="text-muted">{assignment.due}</td>
                                                <td>
                                                    <span className={`badge bg-${assignment.color} bg-opacity-10 text-${assignment.color} rounded-pill`}>
                                                        {assignment.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button className="btn btn-sm btn-light rounded-circle">
                                                        <i className="bi bi-chevron-right"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Column */}
                <div className="col-lg-4">
                    {/* Today's Schedule */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '20px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Today's Schedule</h5>
                        </div>
                        <div className="card-body p-4">
                            <div className="timeline">
                                {scheduleData.map((item, index) => (
                                    <div key={index} className="d-flex mb-4 position-relative">
                                        <div className="d-flex flex-column align-items-center me-3" style={{ minWidth: '60px' }}>
                                            <span className="fw-bold text-body">{item.time.split(' ')[0]}</span>
                                            <small className="text-muted">{item.time.split(' ')[1]}</small>
                                            {index !== scheduleData.length - 1 && (
                                                <div className="h-100 border-start border-2 mt-2" style={{ borderColor: '#e0e0e0' }}></div>
                                            )}
                                        </div>
                                        <div className={`flex-grow-1 p-3 rounded-3 bg-${item.color} bg-opacity-10 border-start border-4 border-${item.color}`}>
                                            <h6 className="fw-bold mb-1 text-body">{item.subject}</h6>
                                            <div className="d-flex justify-content-between align-items-center mb-1">
                                                <small className="text-muted"><i className="bi bi-geo-alt-fill me-1"></i> {item.room}</small>
                                            </div>
                                            <small className="text-muted d-block"><i className="bi bi-person-fill me-1"></i> {item.teacher}</small>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Notice Board */}
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Notice Board</h5>
                        </div>
                        <div className="card-body p-4">
                            <div className="d-flex align-items-start mb-3">
                                <div className="bg-warning bg-opacity-10 p-2 rounded-circle me-3 text-warning">
                                    <i className="bi bi-exclamation-triangle-fill"></i>
                                </div>
                                <div>
                                    <h6 className="fw-bold mb-1">School Closed Tomorrow</h6>
                                    <small className="text-muted">Due to heavy rain forecast.</small>
                                </div>
                            </div>
                            <div className="d-flex align-items-start mb-3">
                                <div className="bg-info bg-opacity-10 p-2 rounded-circle me-3 text-info">
                                    <i className="bi bi-info-circle-fill"></i>
                                </div>
                                <div>
                                    <h6 className="fw-bold mb-1">Annual Sports Day</h6>
                                    <small className="text-muted">Registration opens next week.</small>
                                </div>
                            </div>
                            <div className="d-flex align-items-start">
                                <div className="bg-success bg-opacity-10 p-2 rounded-circle me-3 text-success">
                                    <i className="bi bi-trophy-fill"></i>
                                </div>
                                <div>
                                    <h6 className="fw-bold mb-1">Math Olympiad</h6>
                                    <small className="text-muted">Congratulations to winners!</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
