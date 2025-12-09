import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { useReactToPrint } from 'react-to-print';
import { Receipt } from '../../components/Receipt';

const AccountantDashboard = () => {
    const [selectedPayment, setSelectedPayment] = React.useState(null);
    const componentRef = React.useRef();

    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    });

    // Mock Data
    const monthlyData = [
        { name: 'Jan', income: 4000, expense: 2400 },
        { name: 'Feb', income: 3000, expense: 1398 },
        { name: 'Mar', income: 2000, expense: 9800 },
        { name: 'Apr', income: 2780, expense: 3908 },
        { name: 'May', income: 1890, expense: 4800 },
        { name: 'Jun', income: 2390, expense: 3800 },
        { name: 'Jul', income: 3490, expense: 4300 },
    ];

    const feeStatusData = [
        { name: 'Paid', value: 75 },
        { name: 'Pending', value: 20 },
        { name: 'Overdue', value: 5 },
    ];

    const recentTransactions = [
        { id: 1, type: 'Income', category: 'Tuition Fee', amount: 500, date: '2024-06-01', status: 'Completed' },
        { id: 2, type: 'Expense', category: 'Stationery', amount: 150, date: '2024-06-02', status: 'Pending' },
        { id: 3, type: 'Income', category: 'Library Fee', amount: 50, date: '2024-06-03', status: 'Completed' },
        { id: 4, type: 'Expense', category: 'Maintenance', amount: 1200, date: '2024-06-04', status: 'Completed' },
        { id: 5, type: 'Income', category: 'Donation', amount: 1000, date: '2024-06-05', status: 'Completed' },
    ];

    const studentPayments = [
        { id: 101, student: 'John Doe', class: '10-A', feeType: 'Tuition Fee', amount: 500, date: '2024-06-01', status: 'Paid', method: 'Online' },
        { id: 102, student: 'Jane Smith', class: '9-B', feeType: 'Library Fee', amount: 50, date: '2024-06-02', status: 'Pending', method: 'Cash' },
        { id: 103, student: 'Alice Johnson', class: '12-A', feeType: 'Exam Fee', amount: 200, date: '2024-06-03', status: 'Paid', method: 'Card' },
        { id: 104, student: 'Bob Brown', class: '8-C', feeType: 'Transport Fee', amount: 300, date: '2024-06-04', status: 'Overdue', method: 'Online' },
        { id: 105, student: 'Charlie Davis', class: '11-B', feeType: 'Tuition Fee', amount: 500, date: '2024-06-05', status: 'Paid', method: 'Bank Transfer' },
    ];

    const COLORS = ['#198754', '#ffc107', '#dc3545'];

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Accountant Dashboard</h2>
                    <p className="text-muted mb-0">Overview of financial status and transactions.</p>
                </div>
                <button className="btn btn-primary rounded-pill px-4">
                    <i className="bi bi-plus-lg me-2"></i>New Transaction
                </button>
            </div>

            {/* Key Metrics */}
            <div className="row g-4 mb-4">
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="rounded-circle bg-success bg-opacity-10 p-3 me-3">
                                    <i className="bi bi-graph-up-arrow text-success fs-4"></i>
                                </div>
                                <h6 className="text-muted mb-0 text-uppercase small fw-bold">Total Income</h6>
                            </div>
                            <h3 className="fw-bold mb-1">$124,500</h3>
                            <small className="text-success fw-bold"><i className="bi bi-arrow-up-short"></i> 12% vs last month</small>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="rounded-circle bg-danger bg-opacity-10 p-3 me-3">
                                    <i className="bi bi-graph-down-arrow text-danger fs-4"></i>
                                </div>
                                <h6 className="text-muted mb-0 text-uppercase small fw-bold">Total Expenses</h6>
                            </div>
                            <h3 className="fw-bold mb-1">$45,200</h3>
                            <small className="text-danger fw-bold"><i className="bi bi-arrow-up-short"></i> 5% vs last month</small>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="rounded-circle bg-warning bg-opacity-10 p-3 me-3">
                                    <i className="bi bi-clock-history text-warning fs-4"></i>
                                </div>
                                <h6 className="text-muted mb-0 text-uppercase small fw-bold">Pending Fees</h6>
                            </div>
                            <h3 className="fw-bold mb-1">$15,800</h3>
                            <small className="text-muted">From 120 students</small>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="rounded-circle bg-primary bg-opacity-10 p-3 me-3">
                                    <i className="bi bi-wallet2 text-primary fs-4"></i>
                                </div>
                                <h6 className="text-muted mb-0 text-uppercase small fw-bold">Net Profit</h6>
                            </div>
                            <h3 className="fw-bold mb-1">$79,300</h3>
                            <small className="text-success fw-bold">Healthy margin</small>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="row g-4 mb-4">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Income vs Expenses</h5>
                        </div>
                        <div className="card-body">
                            <div style={{ width: '100%', height: 300 }}>
                                <ResponsiveContainer>
                                    <BarChart data={monthlyData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9ecef" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6c757d' }} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6c757d' }} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                            cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                                        />
                                        <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                        <Bar dataKey="income" name="Income" fill="#198754" radius={[4, 4, 0, 0]} barSize={20} />
                                        <Bar dataKey="expense" name="Expense" fill="#dc3545" radius={[4, 4, 0, 0]} barSize={20} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Fee Collection Status</h5>
                        </div>
                        <div className="card-body d-flex align-items-center justify-content-center">
                            <div style={{ width: '100%', height: 300 }}>
                                <ResponsiveContainer>
                                    <PieChart>
                                        <Pie
                                            data={feeStatusData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={90}
                                            fill="#8884d8"
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {feeStatusData.map((entry, index) => (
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

            {/* Recent Transactions */}
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                <div className="card-header bg-transparent border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold mb-0">Recent Transactions</h5>
                    <button className="btn btn-light btn-sm text-primary fw-bold">View All</button>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light bg-opacity-50">
                                <tr>
                                    <th className="ps-4 py-3 text-muted text-uppercase small fw-bold border-0">Transaction ID</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Date</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Category</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Type</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Amount</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Status</th>
                                    <th className="pe-4 py-3 text-muted text-uppercase small fw-bold border-0 text-end">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentTransactions.map((transaction) => (
                                    <tr key={transaction.id}>
                                        <td className="ps-4 py-3 border-bottom-0 fw-bold">#TRX-{transaction.id}00{transaction.id}</td>
                                        <td className="py-3 border-bottom-0 text-muted">{transaction.date}</td>
                                        <td className="py-3 border-bottom-0">{transaction.category}</td>
                                        <td className="py-3 border-bottom-0">
                                            <span className={`badge bg-${transaction.type === 'Income' ? 'success' : 'danger'} bg-opacity-10 text-${transaction.type === 'Income' ? 'success' : 'danger'} px-3 py-2 rounded-pill`}>
                                                {transaction.type}
                                            </span>
                                        </td>
                                        <td className={`py-3 border-bottom-0 fw-bold text-${transaction.type === 'Income' ? 'success' : 'danger'}`}>
                                            {transaction.type === 'Income' ? '+' : '-'}${transaction.amount}
                                        </td>
                                        <td className="py-3 border-bottom-0">
                                            <span className={`badge bg-${transaction.status === 'Completed' ? 'success' : 'warning'} bg-opacity-10 text-${transaction.status === 'Completed' ? 'success' : 'warning'} px-3 py-2 rounded-pill`}>
                                                {transaction.status}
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

            {/* Student Payments */}
            <div className="card border-0 shadow-sm mt-4" style={{ borderRadius: '15px' }}>
                <div className="card-header bg-transparent border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold mb-0">Student Payments</h5>
                    <button className="btn btn-light btn-sm text-primary fw-bold" onClick={() => alert("Navigating to full payment history...")}>View All</button>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light bg-opacity-50">
                                <tr>
                                    <th className="ps-4 py-3 text-muted text-uppercase small fw-bold border-0">Student Name</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Class</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Fee Type</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Amount</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Date</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Method</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Status</th>
                                    <th className="pe-4 py-3 text-muted text-uppercase small fw-bold border-0 text-end">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {studentPayments.map((payment) => (
                                    <tr key={payment.id}>
                                        <td className="ps-4 py-3 border-bottom-0 fw-bold">{payment.student}</td>
                                        <td className="py-3 border-bottom-0 text-muted">{payment.class}</td>
                                        <td className="py-3 border-bottom-0">{payment.feeType}</td>
                                        <td className="py-3 border-bottom-0 fw-bold">${payment.amount}</td>
                                        <td className="py-3 border-bottom-0 text-muted">{payment.date}</td>
                                        <td className="py-3 border-bottom-0">{payment.method}</td>
                                        <td className="py-3 border-bottom-0">
                                            <span className={`badge bg-${payment.status === 'Paid' ? 'success' : payment.status === 'Pending' ? 'warning' : 'danger'} bg-opacity-10 text-${payment.status === 'Paid' ? 'success' : payment.status === 'Pending' ? 'warning' : 'danger'} px-3 py-2 rounded-pill`}>
                                                {payment.status}
                                            </span>
                                        </td>
                                        <td className="pe-4 py-3 border-bottom-0 text-end">
                                            <button
                                                className="btn btn-light btn-sm rounded-circle"
                                                onClick={() => setSelectedPayment(payment)}
                                            >
                                                <i className="bi bi-eye text-primary"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Payment Details Modal */}
            {selectedPayment && (
                <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content" style={{ borderRadius: '15px', border: 'none' }}>
                            <div className="modal-header border-0">
                                <h5 className="modal-title fw-bold">Payment Details</h5>
                                <button type="button" className="btn-close" onClick={() => setSelectedPayment(null)}></button>
                            </div>
                            <div className="modal-body">
                                <div className="d-flex align-items-center mb-4">
                                    <div className="rounded-circle bg-primary bg-opacity-10 p-3 me-3">
                                        <i className="bi bi-receipt text-primary fs-4"></i>
                                    </div>
                                    <div>
                                        <h6 className="mb-0 fw-bold">{selectedPayment.feeType}</h6>
                                        <small className="text-muted">Transaction ID: #PAY-{selectedPayment.id}</small>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <label className="small text-muted text-uppercase fw-bold">Student Name</label>
                                        <p className="fw-bold mb-0">{selectedPayment.student}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="small text-muted text-uppercase fw-bold">Class</label>
                                        <p className="fw-bold mb-0">{selectedPayment.class}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="small text-muted text-uppercase fw-bold">Amount</label>
                                        <p className="fw-bold text-success mb-0">${selectedPayment.amount}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="small text-muted text-uppercase fw-bold">Date</label>
                                        <p className="fw-bold mb-0">{selectedPayment.date}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="small text-muted text-uppercase fw-bold">Payment Method</label>
                                        <p className="fw-bold mb-0">{selectedPayment.method}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="small text-muted text-uppercase fw-bold">Status</label>
                                        <div>
                                            <span className={`badge bg-${selectedPayment.status === 'Paid' ? 'success' : selectedPayment.status === 'Pending' ? 'warning' : 'danger'} bg-opacity-10 text-${selectedPayment.status === 'Paid' ? 'success' : selectedPayment.status === 'Pending' ? 'warning' : 'danger'} px-3 py-2 rounded-pill`}>
                                                {selectedPayment.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer border-0">
                                <button type="button" className="btn btn-light rounded-pill px-4" onClick={() => setSelectedPayment(null)}>Close</button>
                                <button type="button" className="btn btn-primary rounded-pill px-4" onClick={handlePrint}>
                                    <i className="bi bi-printer me-2"></i>Print Receipt
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Hidden Receipt for Printing */}
            <div style={{ position: 'absolute', top: '-9999px', left: '-9999px' }}>
                <Receipt ref={componentRef} payment={selectedPayment} />
            </div>
        </div>
    );
};

export default AccountantDashboard;
