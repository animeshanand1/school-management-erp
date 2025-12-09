import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { saveMarks } from '../../store/slices/marksSlice';

const MarksEntry = () => {
    const dispatch = useDispatch();
    const exams = useSelector((state) => state.exams.exams);
    const allStudents = useSelector((state) => state.students.students);
    const existingMarks = useSelector((state) => state.marks.marks);

    const [selectedExamId, setSelectedExamId] = useState('');
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedSection, setSelectedSection] = useState('');
    const [marksData, setMarksData] = useState({});
    const [filteredStudents, setFilteredStudents] = useState([]);

    // When exam changes, update class/section if fixed in exam
    useEffect(() => {
        if (selectedExamId) {
            const exam = exams.find(e => e.id === parseInt(selectedExamId));
            if (exam) {
                if (exam.class !== 'All') setSelectedClass(exam.class);
                if (exam.section !== 'All') setSelectedSection(exam.section);
            }
        }
    }, [selectedExamId, exams]);

    // Filter students and load existing marks
    useEffect(() => {
        if (selectedExamId && selectedClass && selectedSection) {
            const students = allStudents.filter(
                s => s.class === selectedClass && s.section === selectedSection
            );
            setFilteredStudents(students);

            // Load existing marks
            const currentMarks = {};
            students.forEach(student => {
                const markRecord = existingMarks.find(
                    m => m.examId === parseInt(selectedExamId) && m.studentId === student.id
                );
                if (markRecord) {
                    currentMarks[student.id] = {
                        marksObtained: markRecord.marksObtained,
                        remarks: markRecord.remarks || ''
                    };
                } else {
                    currentMarks[student.id] = { marksObtained: '', remarks: '' };
                }
            });
            setMarksData(currentMarks);
        } else {
            setFilteredStudents([]);
        }
    }, [selectedExamId, selectedClass, selectedSection, allStudents, existingMarks]);

    const handleMarkChange = (studentId, field, value) => {
        setMarksData(prev => ({
            ...prev,
            [studentId]: {
                ...prev[studentId],
                [field]: value
            }
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const marksToSave = filteredStudents.map(student => ({
            examId: parseInt(selectedExamId),
            studentId: student.id,
            marksObtained: marksData[student.id]?.marksObtained || 0,
            remarks: marksData[student.id]?.remarks || ''
        }));

        dispatch(saveMarks(marksToSave));
        alert('Marks saved successfully!');
    };

    const getSelectedExam = () => exams.find(e => e.id === parseInt(selectedExamId));

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Marks Entry</h2>
                    <p className="text-muted mb-0">Enter and update student marks for examinations.</p>
                </div>
            </div>

            {/* Filters */}
            <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                <div className="card-body p-4">
                    <div className="row g-3 align-items-end">
                        <div className="col-md-4">
                            <label className="form-label fw-bold small text-uppercase text-muted">Select Exam</label>
                            <select
                                className="form-select border-0 bg-body-tertiary"
                                value={selectedExamId}
                                onChange={(e) => setSelectedExamId(e.target.value)}
                            >
                                <option value="">Choose Exam...</option>
                                {exams.map(exam => (
                                    <option key={exam.id} value={exam.id}>{exam.name} ({exam.subject})</option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-bold small text-uppercase text-muted">Class</label>
                            <select
                                className="form-select border-0 bg-body-tertiary"
                                value={selectedClass}
                                onChange={(e) => setSelectedClass(e.target.value)}
                                disabled={getSelectedExam()?.class !== 'All' && getSelectedExam()?.class !== undefined}
                            >
                                <option value="">Select Class</option>
                                <option value="9">Class 9</option>
                                <option value="10">Class 10</option>
                                <option value="11">Class 11</option>
                                <option value="12">Class 12</option>
                            </select>
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-bold small text-uppercase text-muted">Section</label>
                            <select
                                className="form-select border-0 bg-body-tertiary"
                                value={selectedSection}
                                onChange={(e) => setSelectedSection(e.target.value)}
                                disabled={getSelectedExam()?.section !== 'All' && getSelectedExam()?.section !== undefined}
                            >
                                <option value="">Select Section</option>
                                <option value="A">Section A</option>
                                <option value="B">Section B</option>
                                <option value="C">Section C</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Student List & Marks Input */}
            {selectedExamId && selectedClass && selectedSection ? (
                <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                    <div className="card-header bg-transparent border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                        <h5 className="fw-bold mb-0">
                            Student List <span className="text-muted fw-normal fs-6">({filteredStudents.length} Students)</span>
                        </h5>
                        {getSelectedExam() && (
                            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3">
                                Max Marks: {getSelectedExam().maxMarks || 100}
                            </span>
                        )}
                    </div>
                    <div className="card-body p-0">
                        {filteredStudents.length > 0 ? (
                            <form onSubmit={handleSubmit}>
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead className="bg-light bg-opacity-50">
                                            <tr>
                                                <th className="ps-4 py-3 text-muted text-uppercase small fw-bold border-0">Roll No</th>
                                                <th className="py-3 text-muted text-uppercase small fw-bold border-0">Student Name</th>
                                                <th className="py-3 text-muted text-uppercase small fw-bold border-0" style={{ width: '150px' }}>Marks Obtained</th>
                                                <th className="pe-4 py-3 text-muted text-uppercase small fw-bold border-0">Remarks</th>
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
                                                        <input
                                                            type="number"
                                                            className="form-control"
                                                            placeholder="0"
                                                            min="0"
                                                            max={getSelectedExam()?.maxMarks || 100}
                                                            value={marksData[student.id]?.marksObtained || ''}
                                                            onChange={(e) => handleMarkChange(student.id, 'marksObtained', e.target.value)}
                                                            required
                                                        />
                                                    </td>
                                                    <td className="pe-4 py-3 border-bottom-0">
                                                        <input
                                                            type="text"
                                                            className="form-control border-0 bg-body-tertiary"
                                                            placeholder="Add remark..."
                                                            value={marksData[student.id]?.remarks || ''}
                                                            onChange={(e) => handleMarkChange(student.id, 'remarks', e.target.value)}
                                                        />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="card-footer bg-transparent border-0 py-4 text-end" style={{ borderRadius: '0 0 15px 15px' }}>
                                    <button type="button" className="btn btn-light me-2 rounded-pill px-4">Cancel</button>
                                    <button type="submit" className="btn btn-primary rounded-pill px-5 shadow-sm">
                                        <i className="bi bi-save me-2"></i>Save Marks
                                    </button>
                                </div>
                            </form>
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
                        <i className="bi bi-pencil-square text-primary fs-1"></i>
                    </div>
                    <h5 className="fw-bold text-muted">Select Exam Details</h5>
                    <p className="text-muted">Please select an exam, class, and section to enter marks.</p>
                </div>
            )}
        </div>
    );
};

export default MarksEntry;
