import React, { useState } from 'react';
import { useSelector } from 'react-redux';

const ClassAttendance = () => {
    const attendanceRecords = useSelector((state) => state.attendance.records);
    const allStudents = useSelector((state) => state.students.students);

    const [selectedClass, setSelectedClass] = useState('');
    const [selectedSection, setSelectedSection] = useState('');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    // Find the attendance record for the selected date, class, and section
    const currentRecord = attendanceRecords.find(
        r => r.date === selectedDate && r.class === selectedClass && r.section === selectedSection
    );

    // Filter students belonging to the selected class and section
    const classStudents = allStudents.filter(
        s => s.class === selectedClass && s.section === selectedSection
    );

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Present': return <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3">Present</span>;
            case 'Absent': return <span className="badge bg-danger bg-opacity-10 text-danger rounded-pill px-3">Absent</span>;
            case 'Late': return <span className="badge bg-warning bg-opacity-10 text-warning rounded-pill px-3">Late</span>;
            case 'Half Day': return <span className="badge bg-info bg-opacity-10 text-info rounded-pill px-3">Half Day</span>;
            default: return <span className="badge bg-secondary bg-opacity-10 text-secondary rounded-pill px-3">Not Marked</span>;
        }
    };

    // Calculate stats
    const stats = {
        present: 0,
        absent: 0,
        late: 0,
        halfDay: 0,
        total: classStudents.length
    };

    if (currentRecord) {
        Object.values(currentRecord.attendance).forEach(status => {
            if (status === 'Present') stats.present++;
            else if (status === 'Absent') stats.absent++;
            else if (status === 'Late') stats.late++;
            else if (status === 'Half Day') stats.halfDay++;
        });
    }

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Class Attendance Report</h2>
                    <p className="text-muted mb-0">View daily attendance records for a specific class.</p>
                </div>
            </div>

            {/* Filters */}
            <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                <div className="card-body p-4">
                    <div className="row g-3 align-items-end">
                        <div className="col-md-3">
                            <label className="form-label fw-bold small text-uppercase text-muted">Date</label>
                            <input
                                type="date"
                                className="form-control bg-body-tertiary border-0"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                            />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label fw-bold small text-uppercase text-muted">Class</label>
                            <select
                                className="form-select border-0 bg-body-tertiary"
                                value={selectedClass}
                                onChange={(e) => setSelectedClass(e.target.value)}
                            >
                                <option value="">Select Class</option>
                                <option value="9">Class 9</option>
                                <option value="10">Class 10</option>
                                <option value="11">Class 11</option>
                                <option value="12">Class 12</option>
                            </select>
                        </div>
                        <div className="col-md-3">
                            <label className="form-label fw-bold small text-uppercase text-muted">Section</label>
                            <select
                                className="form-select border-0 bg-body-tertiary"
                                value={selectedSection}
                                onChange={(e) => setSelectedSection(e.target.value)}
                            >
                                <option value="">Select Section</option>
                                <option value="A">Section A</option>
                                <option value="B">Section B</option>
                                <option value="C">Section C</option>
                            </select>
                        </div>
                        <div className="col-md-3">
                            <div className="d-grid">
                                <button className="btn btn-primary" disabled={!selectedClass || !selectedSection}>
                                    <i className="bi bi-search me-2"></i>View Report
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {selectedClass && selectedSection ? (
                <>
                    {/* Stats Cards */}
                    <div className="row g-4 mb-4">
                        <div className="col-md-3">
                            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px', borderLeft: '5px solid #198754' }}>
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <small className="text-muted text-uppercase fw-bold">Present</small>
                                            <h3 className="fw-bold text-success mb-0">{stats.present}</h3>
                                        </div>
                                        <div className="bg-success bg-opacity-10 text-success p-3 rounded-circle">
                                            <i className="bi bi-check-circle-fill fs-4"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px', borderLeft: '5px solid #dc3545' }}>
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <small className="text-muted text-uppercase fw-bold">Absent</small>
                                            <h3 className="fw-bold text-danger mb-0">{stats.absent}</h3>
                                        </div>
                                        <div className="bg-danger bg-opacity-10 text-danger p-3 rounded-circle">
                                            <i className="bi bi-x-circle-fill fs-4"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px', borderLeft: '5px solid #ffc107' }}>
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <small className="text-muted text-uppercase fw-bold">Late</small>
                                            <h3 className="fw-bold text-warning mb-0">{stats.late}</h3>
                                        </div>
                                        <div className="bg-warning bg-opacity-10 text-warning p-3 rounded-circle">
                                            <i className="bi bi-clock-fill fs-4"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px', borderLeft: '5px solid #0dcaf0' }}>
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <small className="text-muted text-uppercase fw-bold">Total Students</small>
                                            <h3 className="fw-bold text-info mb-0">{stats.total}</h3>
                                        </div>
                                        <div className="bg-info bg-opacity-10 text-info p-3 rounded-circle">
                                            <i className="bi bi-people-fill fs-4"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Attendance Table */}
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Detailed Report</h5>
                        </div>
                        <div className="card-body p-0">
                            {classStudents.length > 0 ? (
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead className="bg-light bg-opacity-50">
                                            <tr>
                                                <th className="ps-4 py-3 text-muted text-uppercase small fw-bold border-0">Roll No</th>
                                                <th className="py-3 text-muted text-uppercase small fw-bold border-0">Student Name</th>
                                                <th className="py-3 text-muted text-uppercase small fw-bold border-0">Status</th>
                                                <th className="pe-4 py-3 text-muted text-uppercase small fw-bold border-0 text-end">Remarks</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {classStudents.map((student, index) => {
                                                const status = currentRecord ? currentRecord.attendance[student.id] : 'Not Marked';
                                                return (
                                                    <tr key={student.id}>
                                                        <td className="ps-4 py-3 border-bottom-0 fw-bold text-muted">#{index + 1}</td>
                                                        <td className="py-3 border-bottom-0">
                                                            <div className="d-flex align-items-center">
                                                                {student.avatar ? (
                                                                    <img src={student.avatar} alt="" className="rounded-circle me-3" width="32" height="32" />
                                                                ) : (
                                                                    <div className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center me-3" style={{ width: '32px', height: '32px' }}>
                                                                        <span className="fw-bold small">{student.name.charAt(0)}</span>
                                                                    </div>
                                                                )}
                                                                <span className="fw-medium">{student.name}</span>
                                                            </div>
                                                        </td>
                                                        <td className="py-3 border-bottom-0">
                                                            {getStatusBadge(status)}
                                                        </td>
                                                        <td className="pe-4 py-3 border-bottom-0 text-end text-muted">
                                                            {status === 'Not Marked' ? '-' : 'No Remarks'}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-center py-5">
                                    <p className="text-muted">No students found in this class.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </>
            ) : (
                <div className="text-center py-5 mt-4">
                    <div className="d-inline-block p-4 rounded-circle bg-primary bg-opacity-10 mb-3">
                        <i className="bi bi-clipboard-data text-primary fs-1"></i>
                    </div>
                    <h5 className="fw-bold text-muted">View Attendance Report</h5>
                    <p className="text-muted">Select a date, class, and section to view the attendance report.</p>
                </div>
            )}
        </div>
    );
};

export default ClassAttendance;
