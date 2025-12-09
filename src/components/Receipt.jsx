import React from 'react';

export const Receipt = React.forwardRef(({ payment }, ref) => {
    if (!payment) return <div ref={ref}></div>;

    return (
        <div ref={ref} className="p-5" style={{ color: '#000', background: '#fff', fontFamily: 'Arial, sans-serif' }}>
            <div className="text-center mb-5">
                <h2 className="fw-bold text-uppercase" style={{ letterSpacing: '2px' }}>School ERP System</h2>
                <p className="text-muted">123 Education Lane, Knowledge City, ST 12345</p>
                <p className="text-muted">Phone: (555) 123-4567 | Email: accounts@schoolerp.com</p>
                <hr className="my-4" />
            </div>

            <div className="d-flex justify-content-between mb-5">
                <div>
                    <h5 className="fw-bold text-primary mb-3">PAYMENT RECEIPT</h5>
                    <p className="mb-1"><strong>Receipt #:</strong> {`REC-${payment.id}${new Date().getFullYear()}`}</p>
                    <p className="mb-1"><strong>Date:</strong> {payment.date}</p>
                    <p className="mb-0"><strong>Transaction ID:</strong> {`#PAY-${payment.id}`}</p>
                </div>
                <div className="text-end">
                    <div className={`badge bg-${payment.status === 'Paid' ? 'success' : 'warning'} text-white fs-6 px-3 py-2 mb-2`}>
                        {payment.status.toUpperCase()}
                    </div>
                    <p className="mb-1"><strong>Payment Method:</strong> {payment.method}</p>
                </div>
            </div>

            <div className="mb-5">
                <h6 className="fw-bold border-bottom pb-2 mb-3">Student Details</h6>
                <div className="row">
                    <div className="col-6">
                        <p className="mb-1"><strong>Name:</strong> {payment.student}</p>
                        <p className="mb-0"><strong>Class:</strong> {payment.class}</p>
                    </div>
                </div>
            </div>

            <div className="mb-5">
                <table className="table table-bordered border-dark">
                    <thead className="bg-light">
                        <tr>
                            <th className="py-3">Description</th>
                            <th className="py-3 text-end" style={{ width: '200px' }}>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="py-3">
                                <p className="mb-0 fw-bold">{payment.feeType}</p>
                                <small className="text-muted">Tuition and other academic fees</small>
                            </td>
                            <td className="py-3 text-end align-middle">${payment.amount.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td className="py-3 text-end fw-bold">Subtotal</td>
                            <td className="py-3 text-end fw-bold">${payment.amount.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td className="py-3 text-end fw-bold">Tax (0%)</td>
                            <td className="py-3 text-end fw-bold">$0.00</td>
                        </tr>
                        <tr className="bg-light">
                            <td className="py-3 text-end fw-bold fs-5">Total Paid</td>
                            <td className="py-3 text-end fw-bold fs-5 text-primary">${payment.amount.toFixed(2)}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="row mt-5 pt-5">
                <div className="col-6">
                    <div className="border-top border-dark pt-2 d-inline-block" style={{ width: '200px' }}>
                        <p className="mb-0 fw-bold">Accountant Signature</p>
                    </div>
                </div>
                <div className="col-6 text-end">
                    <p className="small text-muted mb-0">This is a computer-generated receipt.</p>
                    <p className="small text-muted">Thank you for your timely payment!</p>
                </div>
            </div>
        </div>
    );
});
