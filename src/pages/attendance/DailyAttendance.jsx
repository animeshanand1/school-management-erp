import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { saveAttendance } from '../../store/slices/attendanceSlice';

const DailyAttendance = () => {
    const allStudents = useSelector((state) => state.students.students);
    const dispatch = useDispatch();

    const [selectedClass, setSelectedClass] = useState('');
    const [selectedSection, setSelectedSection] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendanceData, setAttendanceData] = useState({});
    const [filteredStudents, setFilteredStudents] = useState([]);

    useEffect(() => {
        if (selectedClass && selectedSection) {
            const students = allStudents.filter(
                s => s.class === selectedClass && s.section === selectedSection
            );
            setFilteredStudents(students);

            // Initialize attendance data for these students if not already set
            const initialAttendance = {};
            students.forEach(s => {
                initialAttendance[s.id] = 'Present'; // Default to Present
            });
            setAttendanceData(initialAttendance);
        } else {
            setFilteredStudents([]);
        }
    }, [selectedClass, selectedSection, allStudents]);

    const handleAttendanceChange = (studentId, status) => {
        setAttendanceData(prev => ({
            ...prev,
            [studentId]: status
        }));
    };

    const handleMarkAll = (status) => {
        const newAttendance = {};
        filteredStudents.forEach(s => {
            newAttendance[s.id] = status;
        });
        setAttendanceData(newAttendance);
    };

    const handleSubmit = () => {
        dispatch(saveAttendance({
            date,
            class: selectedClass,
            section: selectedSection,
            attendance: attendanceData
        }));
        alert('Attendance submitted successfully!');
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Present': return 'success';
            case 'Absent': return 'danger';
            case 'Late': return 'warning';
            case 'Half Day': return 'info';
            default: return 'secondary';
        }
    };

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Daily Attendance</h2>
                    <p className="text-muted mb-0">Mark and manage daily student attendance.</p>
                </div>
                <div className="d-flex gap-2">
                    <input
                        type="date"
                        className="form-control shadow-sm"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>
            </div>

            {/* Filters */}
            <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                <div className="card-body p-4">
                    <div className="row g-3 align-items-end">
                        <div className="col-md-4">
                            <label className="form-label fw-bold small text-uppercase text-muted">Select Class</label>
                            <select
                                className="form-select border-0 bg-body-tertiary"
                                value={selectedClass}
                                onChange={(e) => setSelectedClass(e.target.value)}
                            >
                                <option value="">Choose Class...</option>
                                <option value="9">Class 9</option>
                                <option value="10">Class 10</option>
                                <option value="11">Class 11</option>
                                <option value="12">Class 12</option>
                            </select>
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-bold small text-uppercase text-muted">Select Section</label>
                            <select
                                className="form-select border-0 bg-body-tertiary"
                                value={selectedSection}
                                onChange={(e) => setSelectedSection(e.target.value)}
                            >
                                <option value="">Choose Section...</option>
                                <option value="A">Section A</option>
                                <option value="B">Section B</option>
                                <option value="C">Section C</option>
                            </select>
                        </div>
                        <div className="col-md-4">
                            <div className="d-flex gap-2">
                                <button
                                    className="btn btn-outline-success flex-grow-1"
                                    onClick={() => handleMarkAll('Present')}
                                    disabled={filteredStudents.length === 0}
                                >
                                    Mark All Present
                                </button>
                                <button
                                    className="btn btn-outline-danger flex-grow-1"
                                    onClick={() => handleMarkAll('Absent')}
                                    disabled={filteredStudents.length === 0}
                                >
                                    Mark All Absent
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Student List */}
            {selectedClass && selectedSection ? (
                <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                    <div className="card-header bg-transparent border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                        <h5 className="fw-bold mb-0">
                            Student List <span className="text-muted fw-normal fs-6">({filteredStudents.length} Students)</span>
                        </h5>
                        <div className="d-flex gap-3">
                            <div className="d-flex align-items-center gap-2">
                                <span className="badge bg-success rounded-circle p-1"> </span> <small>Present</small>
                            </div>
                            <div className="d-flex align-items-center gap-2">
                                <span className="badge bg-danger rounded-circle p-1"> </span> <small>Absent</small>
                            </div>
                            <div className="d-flex align-items-center gap-2">
                                <span className="badge bg-warning rounded-circle p-1"> </span> <small>Late</small>
                            </div>
                            <div className="d-flex align-items-center gap-2">
                                <span className="badge bg-info rounded-circle p-1"> </span> <small>Half Day</small>
                            </div>
                        </div>
                    </div>
                    <div className="card-body p-0">
                        {filteredStudents.length > 0 ? (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light bg-opacity-50">
                                        <tr>
                                            <th className="ps-4 py-3 text-muted text-uppercase small fw-bold border-0">Roll No</th>
                                            <th className="py-3 text-muted text-uppercase small fw-bold border-0">Student Name</th>
                                            <th className="py-3 text-muted text-uppercase small fw-bold border-0 text-center">Attendance Status</th>
                                            <th className="pe-4 py-3 text-muted text-uppercase small fw-bold border-0 text-end">Remarks</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredStudents.map((student, index) => (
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
                                                    <div className="d-flex justify-content-center gap-2">
                                                        {['Present', 'Absent', 'Late', 'Half Day'].map((status) => (
                                                            <button
                                                                key={status}
                                                                className={`btn btn-sm ${attendanceData[student.id] === status ? `btn-${getStatusColor(status)}` : 'btn-outline-light text-muted border'}`}
                                                                style={{ minWidth: '80px' }}
                                                                onClick={() => handleAttendanceChange(student.id, status)}
                                                            >
                                                                {status}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </td>
                                                <td className="pe-4 py-3 border-bottom-0 text-end">
                                                    <input type="text" className="form-control form-control-sm border-0 bg-body-tertiary" placeholder="Add remark..." />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-5">
                                <i className="bi bi-people text-muted fs-1 mb-3"></i>
                                <p className="text-muted">No students found for the selected Class and Section.</p>
                            </div>
                        )}
                    </div>
                    <div className="card-footer bg-transparent border-0 py-4 text-end" style={{ borderRadius: '0 0 15px 15px' }}>
                        <button className="btn btn-light me-2 rounded-pill px-4">Cancel</button>
                        <button
                            className="btn btn-primary rounded-pill px-5 shadow-sm"
                            onClick={handleSubmit}
                            disabled={filteredStudents.length === 0}
                        >
                            <i className="bi bi-check2-circle me-2"></i>Submit Attendance
                        </button>
                    </div>
                </div>
            ) : (
                <div className="text-center py-5 mt-4">
                    <div className="d-inline-block p-4 rounded-circle bg-primary bg-opacity-10 mb-3">
                        <i className="bi bi-calendar-check text-primary fs-1"></i>
                    </div>
                    <h5 className="fw-bold text-muted">Select Class & Section</h5>
                    <p className="text-muted">Please select a class and section to view the student list and mark attendance.</p>
                </div>
            )}
        </div>
    );
};

export default DailyAttendance;
