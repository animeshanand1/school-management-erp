import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line
} from 'recharts';

const TeacherDashboard = () => {
    // Mock Data
    const attendanceData = [
        { day: 'Mon', present: 45, absent: 5 },
        { day: 'Tue', present: 48, absent: 2 },
        { day: 'Wed', present: 47, absent: 3 },
        { day: 'Thu', present: 44, absent: 6 },
        { day: 'Fri', present: 49, absent: 1 },
    ];

    const scheduleData = [
        { time: '09:00 AM', subject: 'Mathematics', class: 'Class 10-A', room: 'Room 101', color: 'primary' },
        { time: '10:30 AM', subject: 'Physics', class: 'Class 11-B', room: 'Lab 2', color: 'success' },
        { time: '01:00 PM', subject: 'Mathematics', class: 'Class 9-C', room: 'Room 103', color: 'info' },
        { time: '02:30 PM', subject: 'Consultation', class: 'Staff Room', room: '-', color: 'warning' },
    ];

    const notices = [
        { title: 'Staff Meeting', date: 'Today, 4:00 PM', type: 'Urgent' },
        { title: 'Exam Schedule Released', date: 'Yesterday', type: 'Info' },
        { title: 'Holiday on Friday', date: '2 days ago', type: 'General' },
    ];

    const StatCard = ({ title, value, icon, color, trend }) => (
        <div className="col-md-3 mb-4">
            <div className={`card border-0 shadow-sm h-100 overflow-hidden`} style={{ borderRadius: '15px' }}>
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
                            <span className={`badge bg-${color} bg-opacity-10 text-${color} rounded-pill px-3`}>
                                {trend}
                            </span>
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
                    <h1 className="fw-bold mb-1" style={{ background: 'linear-gradient(45deg, #4e73df, #1cc88a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Good Morning, Mr. Anderson
                    </h1>
                    <p className="text-muted mb-0">Here's what's happening in your classes today.</p>
                </div>
                <div className="d-flex gap-3">
                    <button className="btn btn-light shadow-sm rounded-circle p-2" style={{ width: '45px', height: '45px' }}>
                        <i className="bi bi-bell text-muted"></i>
                    </button>
                    <button className="btn btn-primary shadow-sm rounded-pill px-4">
                        <i className="bi bi-plus-lg me-2"></i>Create New
                    </button>
                </div>
            </div>

            {/* Stats Row */}
            <div className="row mb-4">
                <StatCard
                    title="Total Students"
                    value="142"
                    icon="bi-people-fill"
                    color="primary"
                    trend="+5 New"
                />
                <StatCard
                    title="Average Attendance"
                    value="94%"
                    icon="bi-graph-up-arrow"
                    color="success"
                    trend="+2.4%"
                />
                <StatCard
                    title="Pending Assignments"
                    value="28"
                    icon="bi-file-earmark-text-fill"
                    color="warning"
                    trend="Needs Review"
                />
                <StatCard
                    title="Upcoming Classes"
                    value="4"
                    icon="bi-calendar-event-fill"
                    color="info"
                    trend="Today"
                />
            </div>

            <div className="row">
                {/* Main Content Column */}
                <div className="col-lg-8">
                    {/* Attendance Chart */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '20px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                            <h5 className="fw-bold mb-0">Weekly Attendance Overview</h5>
                            <select className="form-select form-select-sm w-auto border-0 bg-body-secondary rounded-pill px-3">
                                <option>This Week</option>
                                <option>Last Week</option>
                            </select>
                        </div>
                        <div className="card-body px-4 pb-4">
                            <div style={{ height: '300px', width: '100%' }}>
                                <ResponsiveContainer>
                                    <BarChart data={attendanceData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#858796' }} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#858796' }} />
                                        <Tooltip
                                            cursor={{ fill: 'transparent' }}
                                            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        />
                                        <Bar dataKey="present" fill="#4e73df" radius={[10, 10, 0, 0]} barSize={40} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* Recent Activity / Quick Actions Grid */}
                    <div className="row">
                        <div className="col-md-6 mb-4">
                            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '20px' }}>
                                <div className="card-body p-4">
                                    <h5 className="fw-bold mb-4">Quick Actions</h5>
                                    <div className="d-grid gap-3">
                                        <button className="btn btn-light text-start p-3 rounded-3 d-flex align-items-center hover-scale transition-all">
                                            <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-3 text-primary">
                                                <i className="bi bi-plus-square-fill fs-5"></i>
                                            </div>
                                            <div>
                                                <div className="fw-bold">Create Assignment</div>
                                                <div className="small text-muted">Assign homework to classes</div>
                                            </div>
                                        </button>
                                        <button className="btn btn-light text-start p-3 rounded-3 d-flex align-items-center hover-scale transition-all">
                                            <div className="bg-success bg-opacity-10 p-2 rounded-circle me-3 text-success">
                                                <i className="bi bi-check-circle-fill fs-5"></i>
                                            </div>
                                            <div>
                                                <div className="fw-bold">Mark Attendance</div>
                                                <div className="small text-muted">Record daily attendance</div>
                                            </div>
                                        </button>
                                        <button className="btn btn-light text-start p-3 rounded-3 d-flex align-items-center hover-scale transition-all">
                                            <div className="bg-info bg-opacity-10 p-2 rounded-circle me-3 text-info">
                                                <i className="bi bi-envelope-fill fs-5"></i>
                                            </div>
                                            <div>
                                                <div className="fw-bold">Send Notice</div>
                                                <div className="small text-muted">Message students or parents</div>
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 mb-4">
                            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '20px' }}>
                                <div className="card-body p-4">
                                    <h5 className="fw-bold mb-4">Notice Board</h5>
                                    <div className="d-flex flex-column gap-3">
                                        {notices.map((notice, index) => (
                                            <div key={index} className="d-flex align-items-start p-3 rounded-3 bg-body-secondary">
                                                <div className="me-3 mt-1">
                                                    <i className="bi bi-pin-angle-fill text-warning fs-5"></i>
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
                                </div>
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
                                            <div className="d-flex justify-content-between align-items-center">
                                                <small className="text-muted"><i className="bi bi-people-fill me-1"></i> {item.class}</small>
                                                <small className="text-muted"><i className="bi bi-geo-alt-fill me-1"></i> {item.room}</small>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Student Performance Mini Chart */}
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '20px' }}>
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-4">Class Performance</h5>
                            <div style={{ height: '200px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={attendanceData}>
                                        <Tooltip
                                            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        />
                                        <Line type="monotone" dataKey="present" stroke="#1cc88a" strokeWidth={3} dot={{ r: 4 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                            <p className="text-center text-muted small mt-2">Average performance trend this week</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;
