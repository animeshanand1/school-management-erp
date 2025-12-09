import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const LibrarianDashboard = () => {
    const navigate = useNavigate();

    // Mock Data
    const issueReturnData = [
        { name: 'Mon', issued: 12, returned: 10 },
        { name: 'Tue', issued: 19, returned: 15 },
        { name: 'Wed', issued: 15, returned: 12 },
        { name: 'Thu', issued: 22, returned: 18 },
        { name: 'Fri', issued: 25, returned: 20 },
        { name: 'Sat', issued: 10, returned: 8 },
    ];

    const categoryData = [
        { name: 'Fiction', value: 400 },
        { name: 'Science', value: 300 },
        { name: 'History', value: 200 },
        { name: 'Biography', value: 100 },
        { name: 'Others', value: 150 },
    ];

    const recentTransactions = [
        { id: 1, book: 'The Great Gatsby', student: 'Alice Smith', class: '10-A', issueDate: '2023-10-01', dueDate: '2023-10-15', status: 'Issued' },
        { id: 2, book: '1984', student: 'Bob Jones', class: '11-B', issueDate: '2023-09-20', dueDate: '2023-10-04', status: 'Overdue' },
        { id: 3, book: 'To Kill a Mockingbird', student: 'Charlie Brown', class: '9-C', issueDate: '2023-10-05', dueDate: '2023-10-19', status: 'Returned' },
        { id: 4, book: 'Pride and Prejudice', student: 'Diana Prince', class: '12-A', issueDate: '2023-10-06', dueDate: '2023-10-20', status: 'Issued' },
        { id: 5, book: 'The Catcher in the Rye', student: 'Evan Wright', class: '10-B', issueDate: '2023-10-07', dueDate: '2023-10-21', status: 'Issued' },
    ];

    const popularBooks = [
        { id: 1, title: 'Harry Potter', author: 'J.K. Rowling', issues: 120 },
        { id: 2, title: 'Percy Jackson', author: 'Rick Riordan', issues: 95 },
        { id: 3, title: 'The Hobbit', author: 'J.R.R. Tolkien', issues: 88 },
        { id: 4, title: 'Diary of a Wimpy Kid', author: 'Jeff Kinney', issues: 85 },
    ];

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Librarian Dashboard</h2>
                    <p className="text-muted mb-0">Manage library resources and student activities.</p>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-primary rounded-pill px-4" onClick={() => navigate('/library/return')}>
                        <i className="bi bi-arrow-left-right me-2"></i>Return Book
                    </button>
                    <button className="btn btn-primary rounded-pill px-4" onClick={() => navigate('/library/issue')}>
                        <i className="bi bi-plus-lg me-2"></i>Issue Book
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
                                    <i className="bi bi-book text-primary fs-4"></i>
                                </div>
                                <h6 className="text-muted mb-0 text-uppercase small fw-bold">Total Books</h6>
                            </div>
                            <h3 className="fw-bold mb-1">5,240</h3>
                            <small className="text-success fw-bold"><i className="bi bi-arrow-up-short"></i> 50 new this month</small>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="rounded-circle bg-warning bg-opacity-10 p-3 me-3">
                                    <i className="bi bi-journal-bookmark text-warning fs-4"></i>
                                </div>
                                <h6 className="text-muted mb-0 text-uppercase small fw-bold">Books Issued</h6>
                            </div>
                            <h3 className="fw-bold mb-1">150</h3>
                            <small className="text-muted">Active loans</small>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="rounded-circle bg-danger bg-opacity-10 p-3 me-3">
                                    <i className="bi bi-exclamation-circle text-danger fs-4"></i>
                                </div>
                                <h6 className="text-muted mb-0 text-uppercase small fw-bold">Overdue Books</h6>
                            </div>
                            <h3 className="fw-bold mb-1">12</h3>
                            <small className="text-danger fw-bold">Action required</small>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="rounded-circle bg-success bg-opacity-10 p-3 me-3">
                                    <i className="bi bi-people text-success fs-4"></i>
                                </div>
                                <h6 className="text-muted mb-0 text-uppercase small fw-bold">Daily Visitors</h6>
                            </div>
                            <h3 className="fw-bold mb-1">85</h3>
                            <small className="text-success fw-bold"><i className="bi bi-arrow-up-short"></i> 10% vs yesterday</small>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="row g-4 mb-4">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Weekly Issue vs Return</h5>
                        </div>
                        <div className="card-body">
                            <div style={{ width: '100%', height: 300 }}>
                                <ResponsiveContainer>
                                    <BarChart data={issueReturnData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9ecef" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6c757d' }} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6c757d' }} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                            cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                                        />
                                        <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                        <Bar dataKey="issued" name="Issued" fill="#0d6efd" radius={[4, 4, 0, 0]} barSize={20} />
                                        <Bar dataKey="returned" name="Returned" fill="#198754" radius={[4, 4, 0, 0]} barSize={20} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Book Categories</h5>
                        </div>
                        <div className="card-body d-flex align-items-center justify-content-center">
                            <div style={{ width: '100%', height: 300 }}>
                                <ResponsiveContainer>
                                    <PieChart>
                                        <Pie
                                            data={categoryData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={90}
                                            fill="#8884d8"
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {categoryData.map((entry, index) => (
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
                {/* Recent Transactions */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                            <h5 className="fw-bold mb-0">Recent Transactions</h5>
                            <button className="btn btn-light btn-sm text-primary fw-bold">View All</button>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light bg-opacity-50">
                                        <tr>
                                            <th className="ps-4 py-3 text-muted text-uppercase small fw-bold border-0">Book Title</th>
                                            <th className="py-3 text-muted text-uppercase small fw-bold border-0">Student</th>
                                            <th className="py-3 text-muted text-uppercase small fw-bold border-0">Class</th>
                                            <th className="py-3 text-muted text-uppercase small fw-bold border-0">Issue Date</th>
                                            <th className="py-3 text-muted text-uppercase small fw-bold border-0">Status</th>
                                            <th className="pe-4 py-3 text-muted text-uppercase small fw-bold border-0 text-end">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentTransactions.map((trx) => (
                                            <tr key={trx.id}>
                                                <td className="ps-4 py-3 border-bottom-0 fw-bold">{trx.book}</td>
                                                <td className="py-3 border-bottom-0 text-muted">{trx.student}</td>
                                                <td className="py-3 border-bottom-0 text-muted">{trx.class}</td>
                                                <td className="py-3 border-bottom-0">{trx.issueDate}</td>
                                                <td className="py-3 border-bottom-0">
                                                    <span className={`badge bg-${trx.status === 'Issued' ? 'warning' : trx.status === 'Returned' ? 'success' : 'danger'} bg-opacity-10 text-${trx.status === 'Issued' ? 'warning' : trx.status === 'Returned' ? 'success' : 'danger'} px-3 py-2 rounded-pill`}>
                                                        {trx.status}
                                                    </span>
                                                </td>
                                                <td className="pe-4 py-3 border-bottom-0 text-end">
                                                    <button className="btn btn-light btn-sm rounded-circle">
                                                        <i className="bi bi-three-dots-vertical text-muted"></i>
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

                {/* Popular Books */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Popular Books</h5>
                        </div>
                        <div className="card-body p-0">
                            <div className="list-group list-group-flush">
                                {popularBooks.map((book) => (
                                    <div key={book.id} className="list-group-item border-0 px-4 py-3 d-flex align-items-center">
                                        <div className="bg-primary bg-opacity-10 rounded p-2 me-3">
                                            <i className="bi bi-book text-primary fs-5"></i>
                                        </div>
                                        <div className="flex-grow-1">
                                            <h6 className="mb-0 fw-bold">{book.title}</h6>
                                            <small className="text-muted">{book.author}</small>
                                        </div>
                                        <span className="badge bg-light text-dark rounded-pill border">{book.issues} issues</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="card-footer bg-transparent border-0 p-3 text-center">
                            <button className="btn btn-link text-decoration-none text-primary fw-bold">View More</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LibrarianDashboard;
