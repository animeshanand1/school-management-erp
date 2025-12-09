import React, { useState } from 'react';
import { useSelector } from 'react-redux';

const MonthlyAttendance = () => {
    const attendanceRecords = useSelector((state) => state.attendance.records);
    const allStudents = useSelector((state) => state.students.students);

    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth().toString());
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedSection, setSelectedSection] = useState('');

    // Filter students for the selected class and section
    const classStudents = allStudents.filter(
        s => s.class === selectedClass && s.section === selectedSection
    );

    // Helper to get days in month
    const getDaysInMonth = (month, year) => {
        return new Date(year, parseInt(month) + 1, 0).getDate();
    };

    // Generate Report Data
    const generateReport = () => {
        if (!selectedClass || !selectedSection) return [];

        const daysInMonth = getDaysInMonth(selectedMonth, selectedYear);
        const reportData = classStudents.map(student => {
            let present = 0;
            let absent = 0;
            let late = 0;
            let halfDay = 0;
            let totalWorkingDays = 0;

            // Iterate through each day of the month
            for (let day = 1; day <= daysInMonth; day++) {
                const dateStr = `${selectedYear}-${(parseInt(selectedMonth) + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;

                // Find record for this specific date
                const record = attendanceRecords.find(
                    r => r.date === dateStr && r.class === selectedClass && r.section === selectedSection
                );

                if (record && record.attendance[student.id]) {
                    totalWorkingDays++;
                    const status = record.attendance[student.id];
                    if (status === 'Present') present++;
                    else if (status === 'Absent') absent++;
                    else if (status === 'Late') late++;
                    else if (status === 'Half Day') halfDay++;
                }
            }

            // Calculate Percentage (Present + Late + 0.5 * Half Day)
            const effectivePresent = present + late + (halfDay * 0.5);
            const percentage = totalWorkingDays > 0 ? ((effectivePresent / totalWorkingDays) * 100).toFixed(1) : '0.0';

            return {
                ...student,
                stats: {
                    present,
                    absent,
                    late,
                    halfDay,
                    totalWorkingDays,
                    percentage
                }
            };
        });

        return reportData;
    };

    const reportData = generateReport();

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="d-flex justify-content-between align-items-center mb-4 no-print">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Monthly Attendance Report</h2>
                    <p className="text-muted mb-0">Generate and view monthly attendance summaries.</p>
                </div>
                <button className="btn btn-outline-primary rounded-pill px-4" onClick={() => window.print()}>
                    <i className="bi bi-printer me-2"></i>Print Report
                </button>
            </div>

            {/* Filters */}
            <div className="card border-0 shadow-sm mb-4 no-print" style={{ borderRadius: '15px' }}>
                <div className="card-body p-4">
                    <div className="row g-3 align-items-end">
                        <div className="col-md-3">
                            <label className="form-label fw-bold small text-uppercase text-muted">Month</label>
                            <select
                                className="form-select border-0 bg-body-tertiary"
                                value={selectedMonth}
                                onChange={(e) => setSelectedMonth(e.target.value)}
                            >
                                {months.map((m, index) => (
                                    <option key={index} value={index}>{m}</option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-3">
                            <label className="form-label fw-bold small text-uppercase text-muted">Year</label>
                            <select
                                className="form-select border-0 bg-body-tertiary"
                                value={selectedYear}
                                onChange={(e) => setSelectedYear(e.target.value)}
                            >
                                <option value="2024">2024</option>
                                <option value="2025">2025</option>
                            </select>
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
                    </div>
                </div>
            </div>

            {/* Report Table */}
            {selectedClass && selectedSection ? (
                <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                    <div className="card-header bg-transparent border-0 pt-4 px-4">
                        <h5 className="fw-bold mb-0">
                            Report for {months[selectedMonth]} {selectedYear}
                            <span className="text-muted fw-normal fs-6 ms-2">
                                (Class {selectedClass} - {selectedSection})
                            </span>
                        </h5>
                    </div>
                    <div className="card-body p-0">
                        {reportData.length > 0 ? (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light bg-opacity-50">
                                        <tr className="text-center">
                                            <th className="ps-4 py-3 text-start text-muted text-uppercase small fw-bold border-0">Student</th>
                                            <th className="py-3 text-muted text-uppercase small fw-bold border-0">Working Days</th>
                                            <th className="py-3 text-success text-uppercase small fw-bold border-0">Present</th>
                                            <th className="py-3 text-danger text-uppercase small fw-bold border-0">Absent</th>
                                            <th className="py-3 text-warning text-uppercase small fw-bold border-0">Late</th>
                                            <th className="py-3 text-info text-uppercase small fw-bold border-0">Half Day</th>
                                            <th className="pe-4 py-3 text-end text-muted text-uppercase small fw-bold border-0">Percentage</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reportData.map((student) => (
                                            <tr key={student.id} className="text-center">
                                                <td className="ps-4 py-3 border-bottom-0 text-start">
                                                    <div className="d-flex align-items-center">
                                                        {student.avatar ? (
                                                            <img src={student.avatar} alt="" className="rounded-circle me-3" width="32" height="32" />
                                                        ) : (
                                                            <div className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center me-3" style={{ width: '32px', height: '32px' }}>
                                                                <span className="fw-bold small">{student.name.charAt(0)}</span>
                                                            </div>
                                                        )}
                                                        <div>
                                                            <div className="fw-medium">{student.name}</div>
                                                            <small className="text-muted">Roll: #{student.id}</small>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-3 border-bottom-0 fw-bold text-muted">{student.stats.totalWorkingDays}</td>
                                                <td className="py-3 border-bottom-0 text-success bg-success bg-opacity-10">{student.stats.present}</td>
                                                <td className="py-3 border-bottom-0 text-danger bg-danger bg-opacity-10">{student.stats.absent}</td>
                                                <td className="py-3 border-bottom-0 text-warning bg-warning bg-opacity-10">{student.stats.late}</td>
                                                <td className="py-3 border-bottom-0 text-info bg-info bg-opacity-10">{student.stats.halfDay}</td>
                                                <td className="pe-4 py-3 border-bottom-0 text-end">
                                                    <div className="d-flex align-items-center justify-content-end">
                                                        <div className="progress flex-grow-1 me-2" style={{ height: '6px', maxWidth: '100px' }}>
                                                            <div
                                                                className={`progress-bar ${parseFloat(student.stats.percentage) >= 75 ? 'bg-success' : parseFloat(student.stats.percentage) >= 50 ? 'bg-warning' : 'bg-danger'}`}
                                                                role="progressbar"
                                                                style={{ width: `${student.stats.percentage}%` }}
                                                            ></div>
                                                        </div>
                                                        <span className={`fw-bold ${parseFloat(student.stats.percentage) >= 75 ? 'text-success' : parseFloat(student.stats.percentage) >= 50 ? 'text-warning' : 'text-danger'}`}>
                                                            {student.stats.percentage}%
                                                        </span>
                                                    </div>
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
                        <i className="bi bi-calendar-range text-primary fs-1"></i>
                    </div>
                    <h5 className="fw-bold text-muted">Generate Monthly Report</h5>
                    <p className="text-muted">Select Month, Year, Class, and Section to view the attendance summary.</p>
                </div>
            )}
        </div>
    );
};

export default MonthlyAttendance;
