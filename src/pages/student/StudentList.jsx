import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addStudent, deleteStudent } from '../../store/slices/studentSlice';

const StudentList = () => {
    const students = useSelector((state) => state.students.students);
    const dispatch = useDispatch();

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedClass, setSelectedClass] = useState('All');
    const [selectedSection, setSelectedSection] = useState('All');
    const [showModal, setShowModal] = useState(false);
    const [newStudent, setNewStudent] = useState({
        name: '',
        class: '',
        section: '',
        parent: '',
        contact: ''
    });

    const filteredStudents = students.filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.parent.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesClass = selectedClass === 'All' || student.class === selectedClass;
        const matchesSection = selectedSection === 'All' || student.section === selectedSection;
        return matchesSearch && matchesClass && matchesSection;
    });

    const handleAddStudent = (e) => {
        e.preventDefault();
        dispatch(addStudent(newStudent));
        setShowModal(false);
        setNewStudent({ name: '', class: '', section: '', parent: '', contact: '' });
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            dispatch(deleteStudent(id));
        }
    };

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Student List</h2>
                    <p className="text-muted mb-0">Manage and view all student records.</p>
                </div>
                <button className="btn btn-primary shadow-sm rounded-pill px-4" onClick={() => setShowModal(true)}>
                    <i className="bi bi-person-plus-fill me-2"></i>Add New Student
                </button>
            </div>

            {/* Filters */}
            <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '15px' }}>
                <div className="card-body p-3">
                    <div className="row g-3">
                        <div className="col-md-4">
                            <div className="input-group">
                                <span className="input-group-text bg-body-tertiary border-0"><i className="bi bi-search"></i></span>
                                <input
                                    type="text"
                                    className="form-control border-0 bg-body-tertiary"
                                    placeholder="Search by name or parent..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-3">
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
                        <div className="col-md-3">
                            <select
                                className="form-select border-0 bg-body-tertiary"
                                value={selectedSection}
                                onChange={(e) => setSelectedSection(e.target.value)}
                            >
                                <option value="All">All Sections</option>
                                <option value="A">Section A</option>
                                <option value="B">Section B</option>
                                <option value="C">Section C</option>
                            </select>
                        </div>
                        <div className="col-md-2 d-grid">
                            <button className="btn btn-light text-primary fw-bold" onClick={() => {
                                setSearchTerm('');
                                setSelectedClass('All');
                                setSelectedSection('All');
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
                                    <th className="ps-4 py-3 text-muted text-uppercase small fw-bold border-0">Student</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Class</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Parent</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Contact</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Status</th>
                                    <th className="pe-4 py-3 text-end text-muted text-uppercase small fw-bold border-0">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStudents.map((student) => (
                                    <tr key={student.id}>
                                        <td className="ps-4 py-3 border-bottom-0">
                                            <div className="d-flex align-items-center">
                                                {student.avatar ? (
                                                    <img src={student.avatar} alt="" className="rounded-circle me-3" width="40" height="40" />
                                                ) : (
                                                    <div className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                                                        <span className="fw-bold">{student.name.charAt(0)}</span>
                                                    </div>
                                                )}
                                                <div>
                                                    <div className="fw-bold text-body">{student.name}</div>
                                                    <small className="text-muted">ID: #{student.id.toString().padStart(4, '0')}</small>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3 border-bottom-0">
                                            <span className="badge bg-body-secondary text-body border rounded-pill px-3">
                                                {student.class} - {student.section}
                                            </span>
                                        </td>
                                        <td className="py-3 border-bottom-0 text-muted">{student.parent}</td>
                                        <td className="py-3 border-bottom-0 text-muted">{student.contact}</td>
                                        <td className="py-3 border-bottom-0">
                                            <span className={`badge rounded-pill px-3 ${student.status === 'Active' ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger'}`}>
                                                {student.status}
                                            </span>
                                        </td>
                                        <td className="pe-4 py-3 border-bottom-0 text-end">
                                            <button className="btn btn-sm btn-light text-primary rounded-circle me-2" title="View Profile">
                                                <i className="bi bi-eye-fill"></i>
                                            </button>
                                            <button className="btn btn-sm btn-light text-info rounded-circle me-2" title="Edit">
                                                <i className="bi bi-pencil-fill"></i>
                                            </button>
                                            <button className="btn btn-sm btn-light text-danger rounded-circle" title="Delete" onClick={() => handleDelete(student.id)}>
                                                <i className="bi bi-trash-fill"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="card-footer bg-transparent border-0 py-3 d-flex justify-content-between align-items-center" style={{ borderRadius: '0 0 15px 15px' }}>
                    <small className="text-muted">Showing {filteredStudents.length} of {students.length} students</small>
                    <nav>
                        <ul className="pagination pagination-sm mb-0">
                            <li className="page-item disabled"><button className="page-link border-0 bg-transparent">Previous</button></li>
                            <li className="page-item active"><button className="page-link rounded-circle bg-primary border-0 mx-1">1</button></li>
                            <li className="page-item"><button className="page-link rounded-circle border-0 text-muted mx-1">2</button></li>
                            <li className="page-item"><button className="page-link rounded-circle border-0 text-muted mx-1">3</button></li>
                            <li className="page-item"><button className="page-link border-0 bg-transparent text-primary">Next</button></li>
                        </ul>
                    </nav>
                </div>
            </div>

            {/* Add Student Modal */}
            {showModal && (
                <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Add New Student</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <form onSubmit={handleAddStudent}>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">Full Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            required
                                            value={newStudent.name}
                                            onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Class</label>
                                            <select
                                                className="form-select"
                                                required
                                                value={newStudent.class}
                                                onChange={(e) => setNewStudent({ ...newStudent, class: e.target.value })}
                                            >
                                                <option value="">Select Class</option>
                                                <option value="9">Class 9</option>
                                                <option value="10">Class 10</option>
                                                <option value="11">Class 11</option>
                                                <option value="12">Class 12</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Section</label>
                                            <select
                                                className="form-select"
                                                required
                                                value={newStudent.section}
                                                onChange={(e) => setNewStudent({ ...newStudent, section: e.target.value })}
                                            >
                                                <option value="">Select Section</option>
                                                <option value="A">A</option>
                                                <option value="B">B</option>
                                                <option value="C">C</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Parent Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            required
                                            value={newStudent.parent}
                                            onChange={(e) => setNewStudent({ ...newStudent, parent: e.target.value })}
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Contact Number</label>
                                        <input
                                            type="tel"
                                            className="form-control"
                                            required
                                            value={newStudent.contact}
                                            onChange={(e) => setNewStudent({ ...newStudent, contact: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary">Add Student</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentList;
