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

const CategoryHouseManagement = () => {
    // Mock Data for Houses
    const houses = [
        { id: 1, name: 'Red House', color: 'danger', captain: 'John Doe', viceCaptain: 'Emma Watson', points: 1250, members: 120 },
        { id: 2, name: 'Blue House', color: 'primary', captain: 'Alice Smith', viceCaptain: 'Tom Holland', points: 1100, members: 115 },
        { id: 3, name: 'Green House', color: 'success', captain: 'Bob Brown', viceCaptain: 'Zendaya', points: 1350, members: 125 },
        { id: 4, name: 'Yellow House', color: 'warning', captain: 'Sarah Davis', viceCaptain: 'Chris Evans', points: 950, members: 110 },
    ];

    // Mock Data for History
    const history = [
        { year: 2023, winner: 'Green House', runnerUp: 'Red House', event: 'Annual Sports Meet' },
        { year: 2022, winner: 'Red House', runnerUp: 'Blue House', event: 'Cultural Fest' },
        { year: 2021, winner: 'Blue House', runnerUp: 'Green House', event: 'Science Exhibition' },
        { year: 2020, winner: 'Yellow House', runnerUp: 'Red House', event: 'Online Quiz Competition' },
    ];

    // Mock Data for Medals
    const medals = [
        { id: 1, house: 'Green House', gold: 15, silver: 10, bronze: 5 },
        { id: 2, house: 'Red House', gold: 12, silver: 12, bronze: 8 },
        { id: 3, house: 'Blue House', gold: 10, silver: 15, bronze: 10 },
        { id: 4, house: 'Yellow House', gold: 8, silver: 8, bronze: 12 },
    ];

    const COLORS = ['#dc3545', '#0d6efd', '#198754', '#ffc107'];

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">House Management System</h2>
                    <p className="text-muted mb-0">Manage school houses, competitions, and achievements.</p>
                </div>
            </div>

            {/* House Overview Cards */}
            <div className="row mb-4">
                {houses.map((house) => (
                    <div key={house.id} className="col-md-6 col-lg-3 mb-4">
                        <div className={`card h-100 border-0 shadow-sm border-start border-4 border-${house.color}`} style={{ borderRadius: '15px' }}>
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-start mb-3">
                                    <h5 className={`fw-bold text-${house.color}`}>{house.name}</h5>
                                    <span className={`badge bg-${house.color} bg-opacity-10 text-${house.color} rounded-pill`}>
                                        {house.points} Pts
                                    </span>
                                </div>
                                <div className="mb-3">
                                    <small className="text-muted d-block text-uppercase fw-bold" style={{ fontSize: '0.7rem' }}>Captain</small>
                                    <div className="fw-medium">{house.captain}</div>
                                </div>
                                <div className="mb-3">
                                    <small className="text-muted d-block text-uppercase fw-bold" style={{ fontSize: '0.7rem' }}>Vice Captain</small>
                                    <div className="fw-medium">{house.viceCaptain}</div>
                                </div>
                                <div className="d-flex align-items-center text-muted small">
                                    <i className="bi bi-people-fill me-2"></i>
                                    {house.members} Members
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row">
                {/* Left Column: Charts & Medals */}
                <div className="col-lg-8">
                    {/* Points Chart */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Current House Standings</h5>
                        </div>
                        <div className="card-body p-4">
                            <div style={{ height: '300px', width: '100%' }}>
                                <ResponsiveContainer>
                                    <BarChart data={houses}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                        <YAxis axisLine={false} tickLine={false} />
                                        <Tooltip cursor={{ fill: 'transparent' }} />
                                        <Bar dataKey="points" radius={[10, 10, 0, 0]}>
                                            {houses.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* Annual Sports Medals */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                            <h5 className="fw-bold mb-0">Annual Sports Medals</h5>
                            <span className="badge bg-primary bg-opacity-10 text-primary">Session 2023-24</span>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light bg-opacity-50">
                                        <tr>
                                            <th className="ps-4 py-3 border-0">House</th>
                                            <th className="py-3 border-0 text-center"><i className="bi bi-trophy-fill text-warning me-1"></i>Gold</th>
                                            <th className="py-3 border-0 text-center"><i className="bi bi-trophy-fill text-secondary me-1"></i>Silver</th>
                                            <th className="py-3 border-0 text-center"><i className="bi bi-trophy-fill text-danger me-1"></i>Bronze</th>
                                            <th className="pe-4 py-3 border-0 text-end">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {medals.map((medal) => (
                                            <tr key={medal.id}>
                                                <td className="ps-4 py-3 fw-bold">{medal.house}</td>
                                                <td className="text-center fw-bold text-warning">{medal.gold}</td>
                                                <td className="text-center fw-bold text-secondary">{medal.silver}</td>
                                                <td className="text-center fw-bold text-danger">{medal.bronze}</td>
                                                <td className="pe-4 text-end fw-bold">{medal.gold + medal.silver + medal.bronze}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: History & Info */}
                <div className="col-lg-4">
                    {/* Competition History */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Competition History</h5>
                        </div>
                        <div className="card-body p-4">
                            <div className="timeline">
                                {history.map((item, index) => (
                                    <div key={index} className="d-flex gap-3 mb-4">
                                        <div className="d-flex flex-column align-items-center">
                                            <div className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                                <span className="fw-bold small">{item.year}</span>
                                            </div>
                                            {index !== history.length - 1 && <div className="h-100 border-start border-2 mt-2" style={{ borderColor: '#e0e0e0' }}></div>}
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1">{item.event}</h6>
                                            <div className="mb-1">
                                                <span className="badge bg-success bg-opacity-10 text-success me-2">Winner: {item.winner}</span>
                                            </div>
                                            <small className="text-muted">Runner Up: {item.runnerUp}</small>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* About Houses */}
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">About House System</h5>
                        </div>
                        <div className="card-body p-4">
                            <p className="text-muted small mb-0">
                                The House System is a traditional feature of schools. The school is divided into four houses. Each student is allocated to one house. Houses compete with one another at sports and maybe in other ways, thus providing a focus for group loyalty.
                            </p>
                            <hr className="my-3" />
                            <h6 className="fw-bold small text-uppercase mb-3">Upcoming Events</h6>
                            <ul className="list-unstyled mb-0">
                                <li className="mb-2 d-flex align-items-center">
                                    <i className="bi bi-calendar-event text-primary me-2"></i>
                                    <small>Inter-House Football (15 Dec)</small>
                                </li>
                                <li className="d-flex align-items-center">
                                    <i className="bi bi-calendar-event text-primary me-2"></i>
                                    <small>Annual Debate (20 Dec)</small>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CategoryHouseManagement;
