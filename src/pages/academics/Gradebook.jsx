import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const Gradebook = () => {
    const exams = useSelector((state) => state.exams.exams);
    const allStudents = useSelector((state) => state.students.students);
    const allMarks = useSelector((state) => state.marks.marks);

    const [selectedClass, setSelectedClass] = useState('');
    const [selectedSection, setSelectedSection] = useState('');
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [classExams, setClassExams] = useState([]);

    // Filter students and exams when class/section changes
    useEffect(() => {
        if (selectedClass && selectedSection) {
            // Filter Students
            const students = allStudents.filter(
                s => s.class === selectedClass && s.section === selectedSection
            );
            setFilteredStudents(students);

            // Filter Exams for this class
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

    const getStudentMarks = (studentId, examId) => {
        const markRecord = allMarks.find(m => m.studentId === studentId && m.examId === examId);
        return markRecord ? markRecord.marksObtained : '-';
    };

    const calculateTotal = (studentId) => {
        let total = 0;
        let maxTotal = 0;
        classExams.forEach(exam => {
            const mark = getStudentMarks(studentId, exam.id);
            if (mark !== '-') {
                total += parseInt(mark);
                maxTotal += parseInt(exam.maxMarks || 100);
            }
        });
        return { total, maxTotal };
    };

    const calculatePercentage = (studentId) => {
        const { total, maxTotal } = calculateTotal(studentId);
        if (maxTotal === 0) return '-';
        return ((total / maxTotal) * 100).toFixed(2) + '%';
    };

    const handleExportCSV = () => {
        if (filteredStudents.length === 0) {
            alert('No data to export. Please select a class and section with students.');
            return;
        }

        // CSV Header
        const headers = ['Student Name', 'Roll No'];
        classExams.forEach(exam => headers.push(`${exam.name} (${exam.subject})`));
        headers.push('Total', 'Percentage');

        // CSV Rows
        const rows = filteredStudents.map(student => {
            const rowData = [
                `"${student.name}"`, // Quote name to handle commas
                student.rollNo || student.id,
            ];

            classExams.forEach(exam => {
                rowData.push(getStudentMarks(student.id, exam.id));
            });

            const { total } = calculateTotal(student.id);
            rowData.push(total);
            rowData.push(`"${calculatePercentage(student.id)}"`); // Quote percentage

            return rowData.join(',');
        });

        const csvContent = [headers.join(','), ...rows].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.setAttribute('href', url);
        link.setAttribute('download', `Gradebook_Class_${selectedClass}_Section_${selectedSection}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Gradebook</h2>
                    <p className="text-muted mb-0">View comprehensive student grades and performance.</p>
                </div>
                <button className="btn btn-outline-primary rounded-pill px-4" onClick={handleExportCSV}>
                    <i className="bi bi-download me-2"></i>Export CSV
                </button>
            </div>

            {/* Filters */}
            <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                <div className="card-body p-4">
                    <div className="row g-3">
                        <div className="col-md-5">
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
                        <div className="col-md-5">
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
                        <div className="col-md-2 d-grid align-items-end">
                            <button className="btn btn-light text-primary fw-bold" onClick={() => {
                                setSelectedClass('');
                                setSelectedSection('');
                            }}>
                                <i className="bi bi-arrow-counterclockwise me-2"></i>Reset
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Gradebook Table */}
            {selectedClass && selectedSection ? (
                <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                    <div className="card-header bg-transparent border-0 pt-4 px-4">
                        <h5 className="fw-bold mb-0">
                            Class {selectedClass} - Section {selectedSection} <span className="text-muted fw-normal fs-6">({filteredStudents.length} Students)</span>
                        </h5>
                    </div>
                    <div className="card-body p-0">
                        {filteredStudents.length > 0 ? (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light bg-opacity-50">
                                        <tr>
                                            <th className="ps-4 py-3 text-muted text-uppercase small fw-bold border-0" style={{ minWidth: '200px' }}>Student Name</th>
                                            {classExams.map(exam => (
                                                <th key={exam.id} className="py-3 text-muted text-uppercase small fw-bold border-0 text-center">
                                                    {exam.name} <br />
                                                    <span className="text-muted fw-normal" style={{ fontSize: '0.7rem' }}>({exam.subject})</span>
                                                </th>
                                            ))}
                                            <th className="py-3 text-muted text-uppercase small fw-bold border-0 text-center bg-primary bg-opacity-10 text-primary">Total</th>
                                            <th className="pe-4 py-3 text-muted text-uppercase small fw-bold border-0 text-center bg-success bg-opacity-10 text-success">Percentage</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredStudents.map((student) => (
                                            <tr key={student.id}>
                                                <td className="ps-4 py-3 border-bottom-0">
                                                    <div className="d-flex align-items-center">
                                                        <div className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center me-3" style={{ width: '32px', height: '32px' }}>
                                                            <span className="fw-bold small">{student.name.charAt(0)}</span>
                                                        </div>
                                                        <div>
                                                            <div className="fw-bold text-body">{student.name}</div>
                                                            <small className="text-muted">Roll: {student.rollNo || student.id}</small>
                                                        </div>
                                                    </div>
                                                </td>
                                                {classExams.map(exam => (
                                                    <td key={exam.id} className="py-3 border-bottom-0 text-center">
                                                        <span className="fw-medium">{getStudentMarks(student.id, exam.id)}</span>
                                                        <span className="text-muted small"> / {exam.maxMarks || 100}</span>
                                                    </td>
                                                ))}
                                                <td className="py-3 border-bottom-0 text-center fw-bold text-primary bg-primary bg-opacity-10">
                                                    {calculateTotal(student.id).total}
                                                </td>
                                                <td className="pe-4 py-3 border-bottom-0 text-center fw-bold text-success bg-success bg-opacity-10">
                                                    {calculatePercentage(student.id)}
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
                </div>
            ) : (
                <div className="text-center py-5 mt-4">
                    <div className="d-inline-block p-4 rounded-circle bg-primary bg-opacity-10 mb-3">
                        <i className="bi bi-table text-primary fs-1"></i>
                    </div>
                    <h5 className="fw-bold text-muted">Select Class & Section</h5>
                    <p className="text-muted">Please select a class and section to view the gradebook.</p>
                </div>
            )}
        </div>
    );
};

export default Gradebook;
