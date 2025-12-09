import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, BarChart, Bar } from 'recharts';

const TransportManagerDashboard = () => {
    const navigate = useNavigate();

    // Mock Data
    const fuelData = [
        { name: 'Week 1', consumption: 450 },
        { name: 'Week 2', consumption: 520 },
        { name: 'Week 3', consumption: 480 },
        { name: 'Week 4', consumption: 600 },
    ];

    const vehicleStatusData = [
        { name: 'On Route', value: 15 },
        { name: 'Available', value: 8 },
        { name: 'Maintenance', value: 3 },
        { name: 'Out of Service', value: 1 },
    ];

    const routeStatus = [
        { id: 1, route: 'Route 101', driver: 'John Smith', vehicle: 'Bus-04', status: 'On Time', eta: '08:15 AM' },
        { id: 2, route: 'Route 102', driver: 'Mike Johnson', vehicle: 'Bus-07', status: 'Delayed', eta: '08:45 AM' },
        { id: 3, route: 'Route 103', driver: 'Sarah Lee', vehicle: 'Van-02', status: 'Completed', eta: '-' },
        { id: 4, route: 'Route 104', driver: 'David Brown', vehicle: 'Bus-01', status: 'On Time', eta: '08:20 AM' },
        { id: 5, route: 'Route 105', driver: 'Emma Wilson', vehicle: 'Bus-12', status: 'Issue', eta: 'Unknown' },
    ];

    const maintenanceSchedule = [
        { id: 1, vehicle: 'Bus-04', type: 'Oil Change', date: '2024-06-15', status: 'Scheduled' },
        { id: 2, vehicle: 'Van-01', type: 'Tire Rotation', date: '2024-06-18', status: 'Pending' },
        { id: 3, vehicle: 'Bus-09', type: 'Brake Inspection', date: '2024-06-10', status: 'Overdue' },
    ];

    const COLORS = ['#198754', '#0d6efd', '#ffc107', '#dc3545'];

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Transport Dashboard</h2>
                    <p className="text-muted mb-0">Monitor fleet status, routes, and maintenance.</p>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-primary rounded-pill px-4" onClick={() => navigate('/transport/track')}>
                        <i className="bi bi-geo-alt me-2"></i>Track Fleet
                    </button>
                    <button className="btn btn-primary rounded-pill px-4" onClick={() => navigate('/transport/assign')}>
                        <i className="bi bi-plus-lg me-2"></i>Assign Route
                    </button>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="row g-4 mb-4">
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="rounded-circle bg-primary bg-opacity-10 p-3 me-3">
                                    <i className="bi bi-bus-front text-primary fs-4"></i>
                                </div>
                                <h6 className="text-muted mb-0 text-uppercase small fw-bold">Total Fleet</h6>
                            </div>
                            <h3 className="fw-bold mb-1">27</h3>
                            <small className="text-muted">Buses & Vans</small>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="rounded-circle bg-success bg-opacity-10 p-3 me-3">
                                    <i className="bi bi-map text-success fs-4"></i>
                                </div>
                                <h6 className="text-muted mb-0 text-uppercase small fw-bold">Active Routes</h6>
                            </div>
                            <h3 className="fw-bold mb-1">12</h3>
                            <small className="text-success fw-bold">Running now</small>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="rounded-circle bg-warning bg-opacity-10 p-3 me-3">
                                    <i className="bi bi-fuel-pump text-warning fs-4"></i>
                                </div>
                                <h6 className="text-muted mb-0 text-uppercase small fw-bold">Fuel Usage</h6>
                            </div>
                            <h3 className="fw-bold mb-1">2,450 L</h3>
                            <small className="text-danger fw-bold"><i className="bi bi-arrow-up-short"></i> 5% vs last week</small>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="rounded-circle bg-danger bg-opacity-10 p-3 me-3">
                                    <i className="bi bi-wrench text-danger fs-4"></i>
                                </div>
                                <h6 className="text-muted mb-0 text-uppercase small fw-bold">Maintenance</h6>
                            </div>
                            <h3 className="fw-bold mb-1">3</h3>
                            <small className="text-danger fw-bold">Vehicles in shop</small>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="row g-4 mb-4">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Weekly Fuel Consumption</h5>
                        </div>
                        <div className="card-body">
                            <div style={{ width: '100%', height: 300 }}>
                                <ResponsiveContainer>
                                    <AreaChart data={fuelData}>
                                        <defs>
                                            <linearGradient id="colorFuel" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#ffc107" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#ffc107" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9ecef" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6c757d' }} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6c757d' }} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                            cursor={{ stroke: '#ffc107', strokeWidth: 2 }}
                                        />
                                        <Area type="monotone" dataKey="consumption" stroke="#ffc107" fillOpacity={1} fill="url(#colorFuel)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Fleet Status</h5>
                        </div>
                        <div className="card-body d-flex align-items-center justify-content-center">
                            <div style={{ width: '100%', height: 300 }}>
                                <ResponsiveContainer>
                                    <PieChart>
                                        <Pie
                                            data={vehicleStatusData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={90}
                                            fill="#8884d8"
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {vehicleStatusData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                        <Legend verticalAlign="bottom" height={36} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                {/* Live Route Status */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                            <h5 className="fw-bold mb-0">Live Route Status</h5>
                            <button className="btn btn-light btn-sm text-primary fw-bold" onClick={() => alert('Navigating to full route list...')}>View All</button>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light bg-opacity-50">
                                        <tr>
                                            <th className="ps-4 py-3 text-muted text-uppercase small fw-bold border-0">Route</th>
                                            <th className="py-3 text-muted text-uppercase small fw-bold border-0">Driver</th>
                                            <th className="py-3 text-muted text-uppercase small fw-bold border-0">Vehicle</th>
                                            <th className="py-3 text-muted text-uppercase small fw-bold border-0">ETA</th>
                                            <th className="py-3 text-muted text-uppercase small fw-bold border-0">Status</th>
                                            <th className="pe-4 py-3 text-muted text-uppercase small fw-bold border-0 text-end">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {routeStatus.map((route) => (
                                            <tr key={route.id}>
                                                <td className="ps-4 py-3 border-bottom-0 fw-bold">{route.route}</td>
                                                <td className="py-3 border-bottom-0 text-muted">{route.driver}</td>
                                                <td className="py-3 border-bottom-0">{route.vehicle}</td>
                                                <td className="py-3 border-bottom-0 fw-bold">{route.eta}</td>
                                                <td className="py-3 border-bottom-0">
                                                    <span className={`badge bg-${route.status === 'On Time' ? 'success' : route.status === 'Completed' ? 'primary' : route.status === 'Delayed' ? 'warning' : 'danger'} bg-opacity-10 text-${route.status === 'On Time' ? 'success' : route.status === 'Completed' ? 'primary' : route.status === 'Delayed' ? 'warning' : 'danger'} px-3 py-2 rounded-pill`}>
                                                        {route.status}
                                                    </span>
                                                </td>
                                                <td className="pe-4 py-3 border-bottom-0 text-end">
                                                    <button className="btn btn-light btn-sm rounded-circle" onClick={() => alert(`Viewing details for ${route.route}`)}>
                                                        <i className="bi bi-geo-alt text-primary"></i>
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

                {/* Maintenance Schedule */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Maintenance Schedule</h5>
                        </div>
                        <div className="card-body p-0">
                            <div className="list-group list-group-flush">
                                {maintenanceSchedule.map((item) => (
                                    <div key={item.id} className="list-group-item border-0 px-4 py-3 d-flex align-items-center">
                                        <div className={`bg-${item.status === 'Overdue' ? 'danger' : 'warning'} bg-opacity-10 rounded p-2 me-3`}>
                                            <i className="bi bi-tools text-dark fs-5"></i>
                                        </div>
                                        <div className="flex-grow-1">
                                            <h6 className="mb-0 fw-bold">{item.vehicle}</h6>
                                            <small className="text-muted">{item.type}</small>
                                        </div>
                                        <div className="text-end">
                                            <small className="d-block fw-bold">{item.date}</small>
                                            <span className={`badge bg-${item.status === 'Overdue' ? 'danger' : 'warning'} text-white rounded-pill`}>{item.status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="card-footer bg-transparent border-0 p-3 text-center">
                            <button className="btn btn-link text-decoration-none text-primary fw-bold" onClick={() => alert('Navigating to full maintenance schedule...')}>View Full Schedule</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TransportManagerDashboard;
