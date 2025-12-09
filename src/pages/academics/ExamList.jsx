import React, { useState } from 'react';
import { useSelector } from 'react-redux';

const ExamList = () => {
    const exams = useSelector((state) => state.exams.exams);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedClass, setSelectedClass] = useState('All');

    const filteredExams = exams.filter(exam => {
        const matchesSearch = exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            exam.subject.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesClass = selectedClass === 'All' || exam.class === selectedClass;
        return matchesSearch && matchesClass;
    });



    const getStatusBadge = (status) => {
        switch (status) {
            case 'Scheduled': return <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3">Scheduled</span>;
            case 'Completed': return <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3">Completed</span>;
            case 'Upcoming': return <span className="badge bg-warning bg-opacity-10 text-warning rounded-pill px-3">Upcoming</span>;
            case 'Cancelled': return <span className="badge bg-danger bg-opacity-10 text-danger rounded-pill px-3">Cancelled</span>;
            default: return <span className="badge bg-secondary bg-opacity-10 text-secondary rounded-pill px-3">{status}</span>;
        }
    };

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Examination List</h2>
                    <p className="text-muted mb-0">Manage and schedule examinations.</p>
                </div>

            </div>

            {/* Filters */}
            <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                <div className="card-body p-3">
                    <div className="row g-3">
                        <div className="col-md-5">
                            <div className="input-group">
                                <span className="input-group-text bg-body-tertiary border-0"><i className="bi bi-search"></i></span>
                                <input
                                    type="text"
                                    className="form-control border-0 bg-body-tertiary"
                                    placeholder="Search by exam name or subject..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-4">
                            <select
                                className="form-select border-0 bg-body-tertiary"
                                value={selectedClass}
                                onChange={(e) => setSelectedClass(e.target.value)}
                            >
                                <option value="All">All Classes</option>
                                <option value="9">Class 9</option>
                                <option value="10">Class 10</option>
                                <option value="11">Class 11</option>
                                <option value="12">Class 12</option>
                            </select>
                        </div>
                        <div className="col-md-3 d-grid">
                            <button className="btn btn-light text-primary fw-bold" onClick={() => {
                                setSearchTerm('');
                                setSelectedClass('All');
                            }}>
                                <i className="bi bi-arrow-counterclockwise me-2"></i>Reset
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light bg-opacity-50">
                                <tr>
                                    <th className="ps-4 py-3 text-muted text-uppercase small fw-bold border-0">Exam Name</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Class & Section</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Subject</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Date</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Status</th>

                                </tr>
                            </thead>
                            <tbody>
                                {filteredExams.length > 0 ? (
                                    filteredExams.map((exam) => (
                                        <tr key={exam.id}>
                                            <td className="ps-4 py-3 border-bottom-0">
                                                <div className="fw-bold text-body">{exam.name}</div>
                                                <small className="text-muted">ID: #{exam.id}</small>
                                            </td>
                                            <td className="py-3 border-bottom-0">
                                                <span className="badge bg-body-secondary text-body border rounded-pill px-3">
                                                    Class {exam.class} - {exam.section}
                                                </span>
                                            </td>
                                            <td className="py-3 border-bottom-0 text-muted">{exam.subject}</td>
                                            <td className="py-3 border-bottom-0 text-muted">
                                                <i className="bi bi-calendar-event me-2"></i>{exam.date}
                                            </td>
                                            <td className="py-3 border-bottom-0">
                                                {getStatusBadge(exam.status)}
                                            </td>

                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-5 text-muted">
                                            <i className="bi bi-journal-x fs-1 d-block mb-3"></i>
                                            No exams found matching your criteria.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="card-footer bg-transparent border-0 py-3 d-flex justify-content-between align-items-center" style={{ borderRadius: '0 0 15px 15px' }}>
                    <small className="text-muted">Showing {filteredExams.length} of {exams.length} exams</small>
                </div>
            </div>


        </div>
    );
};

export default ExamList;
