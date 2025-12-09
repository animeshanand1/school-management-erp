import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { openModal } from '../../store/slices/uiSlice';

const DashboardCard = ({ title, value, color, icon }) => (
    <div className="col-md-3 mb-4">
        <div className={`card text-white bg-${color} h-100 shadow-sm`}>
            <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <h6 className="card-title mb-0 opacity-75">{title}</h6>
                        <h2 className="mt-2 mb-0 fw-bold">{value}</h2>
                    </div>
                    <i className={`bi ${icon} fs-1 opacity-50`}></i>
                </div>
            </div>
        </div>
    </div>
);

const feeData = [
    { name: 'Jan', collected: 4000, pending: 2400 },
    { name: 'Feb', collected: 3000, pending: 1398 },
    { name: 'Mar', collected: 2000, pending: 9800 },
    { name: 'Apr', collected: 2780, pending: 3908 },
    { name: 'May', collected: 1890, pending: 4800 },
    { name: 'Jun', collected: 2390, pending: 3800 },
];

const attendanceData = [
    { name: 'Present', value: 850 },
    { name: 'Absent', value: 150 },
    { name: 'Leave', value: 50 },
];

const COLORS = ['#0088FE', '#FF8042', '#FFBB28'];

const AdminDashboard = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleQuickLink = (action, path = null) => {
        if (path) {
            navigate(path);
        } else {
            dispatch(openModal(action));
            // Temporary alert to show Redux action was dispatched since we don't have the modals implemented visually yet
            alert(`Redux Action Dispatched: openModal('${action}')`);
        }
    };

    return (
        <div className="container-fluid py-4">
            <h2 className="mb-4 fw-bold text-dark">Admin Dashboard</h2>

            {/* Widgets Section */}
            <div className="row mb-4">
                <DashboardCard title="Total Students" value="1,250" color="primary" icon="bi-people-fill" />
                <DashboardCard title="Total Teachers" value="85" color="success" icon="bi-person-badge-fill" />
                <DashboardCard title="Total Parents" value="950" color="warning" icon="bi-person-heart" />
                <DashboardCard title="Total Earnings" value="$125k" color="info" icon="bi-wallet-fill" />
            </div>

            <div className="row mb-4">
                {/* Fee Summary Chart */}
                <div className="col-lg-8 mb-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-white py-3">
                            <h5 className="card-title mb-0 fw-bold">Fee Summary</h5>
                        </div>
                        <div className="card-body">
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={feeData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="collected" fill="#8884d8" name="Collected" />
                                    <Bar dataKey="pending" fill="#82ca9d" name="Pending" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Attendance Summary Chart */}
                <div className="col-lg-4 mb-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-white py-3">
                            <h5 className="card-title mb-0 fw-bold">Attendance Summary</h5>
                        </div>
                        <div className="card-body">
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie
                                        data={attendanceData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {attendanceData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                {/* Exam Schedule */}
                <div className="col-lg-6 mb-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                            <h5 className="card-title mb-0 fw-bold">Exam Schedule</h5>
                            <button className="btn btn-sm btn-outline-primary">View All</button>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover mb-0 align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Exam Name</th>
                                            <th>Class</th>
                                            <th>Date</th>
                                            <th>Time</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Mid-Term Mathematics</td>
                                            <td>Class 10-A</td>
                                            <td>Oct 15, 2023</td>
                                            <td>09:00 AM</td>
                                        </tr>
                                        <tr>
                                            <td>Physics Final</td>
                                            <td>Class 12-B</td>
                                            <td>Oct 16, 2023</td>
                                            <td>10:30 AM</td>
                                        </tr>
                                        <tr>
                                            <td>English Literature</td>
                                            <td>Class 8-C</td>
                                            <td>Oct 18, 2023</td>
                                            <td>01:00 PM</td>
                                        </tr>
                                        <tr>
                                            <td>History Quiz</td>
                                            <td>Class 9-A</td>
                                            <td>Oct 20, 2023</td>
                                            <td>11:00 AM</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Upcoming Events */}
                <div className="col-lg-6 mb-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                            <h5 className="card-title mb-0 fw-bold">Upcoming Events</h5>
                            <button className="btn btn-sm btn-outline-primary">Add Event</button>
                        </div>
                        <div className="card-body">
                            <div className="d-flex align-items-center border-bottom pb-3 mb-3">
                                <div className="bg-primary text-white rounded p-2 text-center me-3" style={{ minWidth: '60px' }}>
                                    <div className="fw-bold">12</div>
                                    <div className="small">OCT</div>
                                </div>
                                <div>
                                    <h6 className="mb-1 fw-bold">Annual Sports Day</h6>
                                    <p className="mb-0 text-muted small">School Playground • 08:00 AM - 04:00 PM</p>
                                </div>
                            </div>
                            <div className="d-flex align-items-center border-bottom pb-3 mb-3">
                                <div className="bg-success text-white rounded p-2 text-center me-3" style={{ minWidth: '60px' }}>
                                    <div className="fw-bold">25</div>
                                    <div className="small">OCT</div>
                                </div>
                                <div>
                                    <h6 className="mb-1 fw-bold">Parent-Teacher Meeting</h6>
                                    <p className="mb-0 text-muted small">Main Auditorium • 09:00 AM - 12:00 PM</p>
                                </div>
                            </div>
                            <div className="d-flex align-items-center">
                                <div className="bg-warning text-white rounded p-2 text-center me-3" style={{ minWidth: '60px' }}>
                                    <div className="fw-bold">05</div>
                                    <div className="small">NOV</div>
                                </div>
                                <div>
                                    <h6 className="mb-1 fw-bold">Science Exhibition</h6>
                                    <p className="mb-0 text-muted small">Science Block • 10:00 AM - 03:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Links */}
            <div className="row">
                <div className="col-12">
                    <div className="card shadow-sm">
                        <div className="card-header bg-white py-3">
                            <h5 className="card-title mb-0 fw-bold">Quick Links</h5>
                        </div>
                        <div className="card-body">
                            <div className="d-flex flex-wrap gap-3">
                                <button
                                    className="btn btn-outline-primary d-flex align-items-center gap-2"
                                    onClick={() => handleQuickLink('addStudent', '/student/admission')}
                                >
                                    <i className="bi bi-person-plus-fill"></i> Add Student
                                </button>
                                <button
                                    className="btn btn-outline-success d-flex align-items-center gap-2"
                                    onClick={() => handleQuickLink('addTeacher', '/teacher/add')}
                                >
                                    <i className="bi bi-person-plus"></i> Add Teacher
                                </button>
                                <button
                                    className="btn btn-outline-warning d-flex align-items-center gap-2"
                                    onClick={() => handleQuickLink('collectFees')}
                                >
                                    <i className="bi bi-cash-coin"></i> Collect Fees
                                </button>
                                <button
                                    className="btn btn-outline-info d-flex align-items-center gap-2"
                                    onClick={() => handleQuickLink('createEvent')}
                                >
                                    <i className="bi bi-calendar-event"></i> Create Event
                                </button>
                                <button
                                    className="btn btn-outline-danger d-flex align-items-center gap-2"
                                    onClick={() => handleQuickLink('sendNotice', '/pages/notices')}
                                >
                                    <i className="bi bi-megaphone"></i> Send Notice
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
