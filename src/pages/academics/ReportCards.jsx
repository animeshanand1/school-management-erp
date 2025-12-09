import React, { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';

const ReportCards = () => {
    const exams = useSelector((state) => state.exams.exams);
    const allStudents = useSelector((state) => state.students.students);
    const allMarks = useSelector((state) => state.marks.marks);

    const [selectedClass, setSelectedClass] = useState('');
    const [selectedSection, setSelectedSection] = useState('');
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [classExams, setClassExams] = useState([]);

    const handlePrint = () => {
        window.print();
    };

    // Filter students and exams when class/section changes
    useEffect(() => {
        if (selectedClass && selectedSection) {
            const students = allStudents.filter(
                s => s.class === selectedClass && s.section === selectedSection
            );
            setFilteredStudents(students);
            setSelectedStudent(null); // Reset selection

            const relevantExams = exams.filter(
                e => (e.class === selectedClass || e.class === 'All') &&
                    (e.section === selectedSection || e.section === 'All')
            );
            setClassExams(relevantExams);
        } else {
            setFilteredStudents([]);
            setClassExams([]);
        }
    }, [selectedClass, selectedSection, allStudents, exams]);

    const getStudentExamDetails = (studentId, examId) => {
        const markRecord = allMarks.find(m => m.studentId === studentId && m.examId === examId);
        return markRecord || { marksObtained: '-', remarks: '-' };
    };

    const calculateTotal = (studentId) => {
        let total = 0;
        let maxTotal = 0;
        classExams.forEach(exam => {
            const { marksObtained } = getStudentExamDetails(studentId, exam.id);
            if (marksObtained !== '-') {
                total += parseInt(marksObtained);
                maxTotal += parseInt(exam.maxMarks || 100);
            }
        });
        return { total, maxTotal };
    };

    const calculatePercentage = (studentId) => {
        const { total, maxTotal } = calculateTotal(studentId);
        if (maxTotal === 0) return '-';
        return ((total / maxTotal) * 100).toFixed(2);
    };

    const getGrade = (percentage) => {
        if (percentage === '-') return '-';
        const p = parseFloat(percentage);
        if (p >= 90) return 'A+';
        if (p >= 80) return 'A';
        if (p >= 70) return 'B+';
        if (p >= 60) return 'B';
        if (p >= 50) return 'C';
        if (p >= 40) return 'D';
        return 'F';
    };

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Report Cards</h2>
                    <p className="text-muted mb-0">Generate and print student report cards.</p>
                </div>
            </div>

            <div className="row g-4">
                {/* Sidebar: Filters & Student List */}
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-3">Select Student</h5>
                            <div className="row g-2 mb-3">
                                <div className="col-6">
                                    <select
                                        className="form-select bg-body-tertiary border-0"
                                        value={selectedClass}
                                        onChange={(e) => setSelectedClass(e.target.value)}
                                    >
                                        <option value="">Class</option>
                                        <option value="9">Class 9</option>
                                        <option value="10">Class 10</option>
                                        <option value="11">Class 11</option>
                                        <option value="12">Class 12</option>
                                    </select>
                                </div>
                                <div className="col-6">
                                    <select
                                        className="form-select bg-body-tertiary border-0"
                                        value={selectedSection}
                                        onChange={(e) => setSelectedSection(e.target.value)}
                                    >
                                        <option value="">Section</option>
                                        <option value="A">Section A</option>
                                        <option value="B">Section B</option>
                                        <option value="C">Section C</option>
                                    </select>
                                </div>
                            </div>

                            <div className="list-group list-group-flush overflow-auto" style={{ maxHeight: '500px' }}>
                                {filteredStudents.length > 0 ? (
                                    filteredStudents.map(student => (
                                        <button
                                            key={student.id}
                                            className={`list-group-item list-group-item-action border-0 rounded mb-1 px-3 py-2 ${selectedStudent?.id === student.id ? 'active' : ''}`}
                                            onClick={() => setSelectedStudent(student)}
                                        >
                                            <div className="d-flex w-100 justify-content-between align-items-center">
                                                <div>
                                                    <h6 className="mb-0">{student.name}</h6>
                                                    <small className={selectedStudent?.id === student.id ? 'text-white-50' : 'text-muted'}>Roll: {student.rollNo || student.id}</small>
                                                </div>
                                                <i className="bi bi-chevron-right small"></i>
                                            </div>
                                        </button>
                                    ))
                                ) : (
                                    <div className="text-center py-4 text-muted">
                                        <small>Select Class & Section to view students</small>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content: Report Card Preview */}
                <div className="col-md-8">
                    {selectedStudent ? (
                        <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                            <div className="card-header bg-transparent border-0 d-flex justify-content-between align-items-center p-4">
                                <h5 className="fw-bold mb-0 text-primary">Report Card Preview</h5>
                                <button className="btn btn-primary rounded-pill px-4" onClick={handlePrint}>
                                    <i className="bi bi-printer me-2"></i>Print
                                </button>
                            </div>
                            <div className="card-body p-4 bg-light overflow-auto">
                                {/* Printable Area */}
                                <div className="bg-white p-5 shadow-sm mx-auto" style={{ maxWidth: '800px', minHeight: '1000px' }} id="printable-area">
                                    {/* School Header */}
                                    <div className="text-center mb-5 border-bottom pb-4">
                                        <div className="d-flex justify-content-center align-items-center mb-3">
                                            <i className="bi bi-mortarboard-fill text-primary fs-1 me-3"></i>
                                            <div className="text-start">
                                                <h2 className="fw-bold text-uppercase mb-0" style={{ letterSpacing: '2px' }}>Excellence Academy</h2>
                                                <p className="text-muted mb-0 small">123 Education Lane, Knowledge City, State - 400001</p>
                                                <p className="text-muted mb-0 small">Phone: +1 234 567 890 | Email: info@excellence.edu</p>
                                            </div>
                                        </div>
                                        <h4 className="fw-bold text-uppercase mt-4 mb-0">Student Report Card</h4>
                                        <p className="text-muted">Academic Year 2024-2025</p>
                                    </div>

                                    {/* Student Details */}
                                    <div className="row mb-5">
                                        <div className="col-md-6">
                                            <table className="table table-borderless table-sm">
                                                <tbody>
                                                    <tr>
                                                        <td className="text-muted" style={{ width: '120px' }}>Student Name:</td>
                                                        <td className="fw-bold">{selectedStudent.name}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="text-muted">Roll Number:</td>
                                                        <td className="fw-bold">{selectedStudent.rollNo || selectedStudent.id}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="text-muted">Date of Birth:</td>
                                                        <td className="fw-bold">{selectedStudent.dob || 'N/A'}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        <div className="col-md-6">
                                            <table className="table table-borderless table-sm">
                                                <tbody>
                                                    <tr>
                                                        <td className="text-muted" style={{ width: '100px' }}>Class:</td>
                                                        <td className="fw-bold">{selectedStudent.class} - {selectedStudent.section}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="text-muted">Parent:</td>
                                                        <td className="fw-bold">{selectedStudent.parent}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="text-muted">Contact:</td>
                                                        <td className="fw-bold">{selectedStudent.contact}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    {/* Academic Performance */}
                                    <h6 className="fw-bold text-uppercase text-muted mb-3 border-bottom pb-2">Academic Performance</h6>

                                    <table className="table table-bordered border-secondary mb-5 align-middle">
                                        <thead className="bg-light text-center">
                                            <tr>
                                                <th className="py-3">Exam Name</th>
                                                <th className="py-3">Subject</th>
                                                <th className="py-3">Max Marks</th>
                                                <th className="py-3">Marks Obtained</th>
                                                <th className="py-3">Grade</th>
                                                <th className="py-3">Remarks</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-center">
                                            {classExams.map(exam => {
                                                const { marksObtained, remarks } = getStudentExamDetails(selectedStudent.id, exam.id);
                                                const max = exam.maxMarks || 100;
                                                const percentage = marksObtained !== '-' ? ((marksObtained / max) * 100) : '-';
                                                return (
                                                    <tr key={exam.id}>
                                                        <td className="text-start fw-bold">{exam.name}</td>
                                                        <td>{exam.subject}</td>
                                                        <td>{max}</td>
                                                        <td>{marksObtained}</td>
                                                        <td className="fw-bold">{getGrade(percentage)}</td>
                                                        <td className="text-muted small fst-italic">{remarks !== '-' ? remarks : ''}</td>
                                                    </tr>
                                                );
                                            })}
                                            <tr className="bg-light fw-bold">
                                                <td colSpan="2" className="text-end pe-4">Grand Total</td>
                                                <td>{calculateTotal(selectedStudent.id).maxTotal}</td>
                                                <td>{calculateTotal(selectedStudent.id).total}</td>
                                                <td>{getGrade(calculatePercentage(selectedStudent.id))}</td>
                                                <td></td>
                                            </tr>
                                        </tbody>
                                    </table>

                                    {/* Summary */}
                                    <div className="row mb-5">
                                        <div className="col-md-6">
                                            <div className="border rounded p-3 text-center">
                                                <h6 className="text-muted text-uppercase small mb-2">Overall Percentage</h6>
                                                <h2 className="fw-bold text-primary mb-0">{calculatePercentage(selectedStudent.id)}%</h2>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="border rounded p-3 text-center">
                                                <h6 className="text-muted text-uppercase small mb-2">Final Grade</h6>
                                                <h2 className="fw-bold text-success mb-0">{getGrade(calculatePercentage(selectedStudent.id))}</h2>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Remarks & Signatures */}
                                    <div className="mt-auto pt-5">
                                        <div className="mb-5">
                                            <h6 className="fw-bold text-uppercase small text-muted mb-2">Class Teacher's Remarks:</h6>
                                            <div className="border-bottom border-dark" style={{ height: '30px' }}></div>
                                            <div className="border-bottom border-dark mt-4" style={{ height: '30px' }}></div>
                                        </div>

                                        <div className="row mt-5 pt-4">
                                            <div className="col-4 text-center">
                                                <div className="border-top border-dark pt-2">
                                                    <p className="fw-bold mb-0 small text-uppercase">Class Teacher</p>
                                                </div>
                                            </div>
                                            <div className="col-4 text-center">
                                                <div className="border-top border-dark pt-2">
                                                    <p className="fw-bold mb-0 small text-uppercase">Principal</p>
                                                </div>
                                            </div>
                                            <div className="col-4 text-center">
                                                <div className="border-top border-dark pt-2">
                                                    <p className="fw-bold mb-0 small text-uppercase">Parent</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="card border-0 shadow-sm h-100 d-flex align-items-center justify-content-center" style={{ borderRadius: '15px', minHeight: '400px' }}>
                            <div className="text-center text-muted">
                                <i className="bi bi-card-checklist fs-1 mb-3 d-block"></i>
                                <h5>Select a student to generate report card</h5>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ReportCards;
