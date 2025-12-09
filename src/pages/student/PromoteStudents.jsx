import React, { useState } from 'react';

const PromoteStudents = () => {
    const [step, setStep] = useState(1);
    const [selection, setSelection] = useState({
        fromClass: '',
        fromSection: '',
        toClass: '',
        toSection: ''
    });
    const [students, setStudents] = useState([]);
    const [selectedStudents, setSelectedStudents] = useState([]);

    // Mock Data for students
    const mockStudents = [
        { id: 1, name: 'Alex Johnson', roll: 101, result: 'Pass', percentage: '85%', attendance: '92%' },
        { id: 2, name: 'Sarah Smith', roll: 102, result: 'Pass', percentage: '92%', attendance: '96%' },
        { id: 3, name: 'Michael Brown', roll: 103, result: 'Fail', percentage: '32%', attendance: '65%' },
        { id: 4, name: 'Emily Davis', roll: 104, result: 'Pass', percentage: '78%', attendance: '88%' },
        { id: 5, name: 'James Wilson', roll: 105, result: 'Pass', percentage: '81%', attendance: '90%' },
        { id: 6, name: 'Jessica Taylor', roll: 106, result: 'Pass', percentage: '89%', attendance: '94%' },
    ];

    const handleFetch = () => {
        if (selection.fromClass && selection.fromSection && selection.toClass && selection.toSection) {
            setStudents(mockStudents);
            setStep(2);
        } else {
            alert('Please select all fields');
        }
    };

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelectedStudents(students.filter(s => s.result === 'Pass').map(s => s.id));
        } else {
            setSelectedStudents([]);
        }
    };

    const handleSelectStudent = (id) => {
        if (selectedStudents.includes(id)) {
            setSelectedStudents(selectedStudents.filter(sid => sid !== id));
        } else {
            setSelectedStudents([...selectedStudents, id]);
        }
    };

    const handlePromote = () => {
        alert(`Successfully promoted ${selectedStudents.length} students to Class ${selection.toClass} - ${selection.toSection}`);
        setStep(1);
        setSelection({ fromClass: '', fromSection: '', toClass: '', toSection: '' });
        setStudents([]);
        setSelectedStudents([]);
    };

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Promote Students</h2>
                    <p className="text-muted mb-0">Move students to the next academic session.</p>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-12">
                    {/* Selection Card */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0"><i className="bi bi-sliders me-2 text-primary"></i>Promotion Criteria</h5>
                        </div>
                        <div className="card-body p-4">
                            <div className="row g-4 align-items-end">
                                <div className="col-md-5">
                                    <div className="p-3 bg-body-tertiary rounded-3 border border-dashed">
                                        <h6 className="fw-bold text-muted text-uppercase small mb-3">Current Session (2023-24)</h6>
                                        <div className="row g-3">
                                            <div className="col-6">
                                                <label className="form-label small fw-bold">Class</label>
                                                <select
                                                    className="form-select border-0 shadow-sm"
                                                    value={selection.fromClass}
                                                    onChange={(e) => setSelection({ ...selection, fromClass: e.target.value })}
                                                >
                                                    <option value="">Select</option>
                                                    <option value="9">Class 9</option>
                                                    <option value="10">Class 10</option>
                                                </select>
                                            </div>
                                            <div className="col-6">
                                                <label className="form-label small fw-bold">Section</label>
                                                <select
                                                    className="form-select border-0 shadow-sm"
                                                    value={selection.fromSection}
                                                    onChange={(e) => setSelection({ ...selection, fromSection: e.target.value })}
                                                >
                                                    <option value="">Select</option>
                                                    <option value="A">A</option>
                                                    <option value="B">B</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-md-2 text-center">
                                    <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-10 text-primary rounded-circle" style={{ width: '50px', height: '50px' }}>
                                        <i className="bi bi-arrow-right fs-4"></i>
                                    </div>
                                </div>

                                <div className="col-md-5">
                                    <div className="p-3 bg-body-tertiary rounded-3 border border-dashed">
                                        <h6 className="fw-bold text-muted text-uppercase small mb-3">Next Session (2024-25)</h6>
                                        <div className="row g-3">
                                            <div className="col-6">
                                                <label className="form-label small fw-bold">Promote To Class</label>
                                                <select
                                                    className="form-select border-0 shadow-sm"
                                                    value={selection.toClass}
                                                    onChange={(e) => setSelection({ ...selection, toClass: e.target.value })}
                                                >
                                                    <option value="">Select</option>
                                                    <option value="10">Class 10</option>
                                                    <option value="11">Class 11</option>
                                                </select>
                                            </div>
                                            <div className="col-6">
                                                <label className="form-label small fw-bold">Section</label>
                                                <select
                                                    className="form-select border-0 shadow-sm"
                                                    value={selection.toSection}
                                                    onChange={(e) => setSelection({ ...selection, toSection: e.target.value })}
                                                >
                                                    <option value="">Select</option>
                                                    <option value="A">A</option>
                                                    <option value="B">B</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-12 text-end mt-4">
                                    <button className="btn btn-primary px-4 rounded-pill" onClick={handleFetch}>
                                        <i className="bi bi-search me-2"></i>Fetch Students
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Student List */}
                    {step === 2 && (
                        <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                            <div className="card-header bg-transparent border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                                <h5 className="fw-bold mb-0">Student List</h5>
                                <div className="badge bg-info bg-opacity-10 text-info px-3 py-2 rounded-pill">
                                    Selected: {selectedStudents.length} / {students.length}
                                </div>
                            </div>
                            <div className="card-body p-0">
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead className="bg-light bg-opacity-50">
                                            <tr>
                                                <th className="ps-4 py-3" style={{ width: '50px' }}>
                                                    <div className="form-check">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            onChange={handleSelectAll}
                                                            checked={selectedStudents.length > 0 && selectedStudents.length === students.filter(s => s.result === 'Pass').length}
                                                        />
                                                    </div>
                                                </th>
                                                <th className="py-3 text-muted text-uppercase small fw-bold border-0">Roll No</th>
                                                <th className="py-3 text-muted text-uppercase small fw-bold border-0">Student Name</th>
                                                <th className="py-3 text-muted text-uppercase small fw-bold border-0">Attendance</th>
                                                <th className="py-3 text-muted text-uppercase small fw-bold border-0">Result</th>
                                                <th className="pe-4 py-3 text-end text-muted text-uppercase small fw-bold border-0">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {students.map((student) => (
                                                <tr key={student.id} className={student.result === 'Fail' ? 'table-danger bg-opacity-10' : ''}>
                                                    <td className="ps-4 py-3 border-bottom-0">
                                                        <div className="form-check">
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                checked={selectedStudents.includes(student.id)}
                                                                onChange={() => handleSelectStudent(student.id)}
                                                                disabled={student.result === 'Fail'}
                                                            />
                                                        </div>
                                                    </td>
                                                    <td className="py-3 border-bottom-0 fw-bold text-muted">#{student.roll}</td>
                                                    <td className="py-3 border-bottom-0">
                                                        <div className="fw-bold text-body">{student.name}</div>
                                                    </td>
                                                    <td className="py-3 border-bottom-0">
                                                        <div className="d-flex align-items-center gap-2">
                                                            <div className="progress flex-grow-1" style={{ height: '6px', width: '80px' }}>
                                                                <div
                                                                    className={`progress-bar ${parseInt(student.attendance) > 75 ? 'bg-success' : 'bg-warning'}`}
                                                                    style={{ width: student.attendance }}
                                                                ></div>
                                                            </div>
                                                            <small className="text-muted">{student.attendance}</small>
                                                        </div>
                                                    </td>
                                                    <td className="py-3 border-bottom-0">
                                                        <span className="fw-bold">{student.percentage}</span>
                                                    </td>
                                                    <td className="pe-4 py-3 border-bottom-0 text-end">
                                                        <span className={`badge rounded-pill px-3 ${student.result === 'Pass' ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger'}`}>
                                                            {student.result}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div className="card-footer bg-transparent border-0 py-4 text-end" style={{ borderRadius: '0 0 15px 15px' }}>
                                <button className="btn btn-light me-2 rounded-pill px-4" onClick={() => setStep(1)}>Cancel</button>
                                <button
                                    className="btn btn-success rounded-pill px-4"
                                    onClick={handlePromote}
                                    disabled={selectedStudents.length === 0}
                                >
                                    <i className="bi bi-check-circle-fill me-2"></i>Promote Students
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PromoteStudents;
