import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTeacher, deleteTeacher, updateTeacher } from '../../store/slices/teacherSlice';
import { useNavigate } from 'react-router-dom';

const TeacherList = () => {
    const teachers = useSelector((state) => state.teachers.teachers);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('All');
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentId, setCurrentId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        subject: '',
        email: '',
        phone: '',
        qualification: ''
    });

    const filteredTeachers = teachers.filter(teacher => {
        const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            teacher.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSubject = selectedSubject === 'All' || teacher.subject === selectedSubject;
        return matchesSearch && matchesSubject;
    });

    const handleOpenModal = (teacher = null) => {
        if (teacher) {
            setIsEditing(true);
            setCurrentId(teacher.id);
            setFormData({
                name: teacher.name,
                subject: teacher.subject,
                email: teacher.email,
                phone: teacher.phone,
                qualification: teacher.qualification
            });
        } else {
            setIsEditing(false);
            setCurrentId(null);
            setFormData({ name: '', subject: '', email: '', phone: '', qualification: '' });
        }
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing) {
            dispatch(updateTeacher({
                id: currentId,
                ...formData,
                status: 'Active', // Preserve or update status as needed
                avatar: null // Preserve or update avatar as needed
            }));
        } else {
            dispatch(addTeacher(formData));
        }
        setShowModal(false);
        setFormData({ name: '', subject: '', email: '', phone: '', qualification: '' });
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this teacher?')) {
            dispatch(deleteTeacher(id));
        }
    };

    const handleView = (id) => {
        // Navigate to profile page. In a real app, you'd pass the ID.
        // For now, we'll navigate to the static profile page.
        navigate('/teacher/profile');
    };

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Teachers List</h2>
                    <p className="text-muted mb-0">Manage and view all teacher records.</p>
                </div>
                <button className="btn btn-primary shadow-sm rounded-pill px-4" onClick={() => handleOpenModal()}>
                    <i className="bi bi-person-plus-fill me-2"></i>Add New Teacher
                </button>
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
                                    placeholder="Search by name or email..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-4">
                            <select
                                className="form-select border-0 bg-body-tertiary"
                                value={selectedSubject}
                                onChange={(e) => setSelectedSubject(e.target.value)}
                            >
                                <option value="All">All Subjects</option>
                                <option value="Mathematics">Mathematics</option>
                                <option value="Science">Science</option>
                                <option value="English">English</option>
                                <option value="History">History</option>
                                <option value="Computer Science">Computer Science</option>
                            </select>
                        </div>
                        <div className="col-md-3 d-grid">
                            <button className="btn btn-light text-primary fw-bold" onClick={() => {
                                setSearchTerm('');
                                setSelectedSubject('All');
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
                                    <th className="ps-4 py-3 text-muted text-uppercase small fw-bold border-0">Teacher</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Subject</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Qualification</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Contact</th>
                                    <th className="py-3 text-muted text-uppercase small fw-bold border-0">Status</th>
                                    <th className="pe-4 py-3 text-end text-muted text-uppercase small fw-bold border-0">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredTeachers.map((teacher) => (
                                    <tr key={teacher.id}>
                                        <td className="ps-4 py-3 border-bottom-0">
                                            <div className="d-flex align-items-center">
                                                {teacher.avatar ? (
                                                    <img src={teacher.avatar} alt="" className="rounded-circle me-3" width="40" height="40" />
                                                ) : (
                                                    <div className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                                                        <span className="fw-bold">{teacher.name.charAt(0)}</span>
                                                    </div>
                                                )}
                                                <div>
                                                    <div className="fw-bold text-body">{teacher.name}</div>
                                                    <small className="text-muted">ID: #{teacher.id}</small>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3 border-bottom-0">
                                            <span className="badge bg-body-secondary text-body border rounded-pill px-3">
                                                {teacher.subject}
                                            </span>
                                        </td>
                                        <td className="py-3 border-bottom-0 text-muted">{teacher.qualification}</td>
                                        <td className="py-3 border-bottom-0">
                                            <div className="d-flex flex-column">
                                                <small className="text-muted"><i className="bi bi-envelope me-1"></i>{teacher.email}</small>
                                                <small className="text-muted"><i className="bi bi-telephone me-1"></i>{teacher.phone}</small>
                                            </div>
                                        </td>
                                        <td className="py-3 border-bottom-0">
                                            <span className={`badge rounded-pill px-3 ${teacher.status === 'Active' ? 'bg-success bg-opacity-10 text-success' : 'bg-warning bg-opacity-10 text-warning'}`}>
                                                {teacher.status}
                                            </span>
                                        </td>
                                        <td className="pe-4 py-3 border-bottom-0 text-end">
                                            <button className="btn btn-sm btn-light text-primary rounded-circle me-2" title="View Profile" onClick={() => handleView(teacher.id)}>
                                                <i className="bi bi-eye-fill"></i>
                                            </button>
                                            <button className="btn btn-sm btn-light text-info rounded-circle me-2" title="Edit" onClick={() => handleOpenModal(teacher)}>
                                                <i className="bi bi-pencil-fill"></i>
                                            </button>
                                            <button className="btn btn-sm btn-light text-danger rounded-circle" title="Delete" onClick={() => handleDelete(teacher.id)}>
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
                    <small className="text-muted">Showing {filteredTeachers.length} of {teachers.length} teachers</small>
                    <nav>
                        <ul className="pagination pagination-sm mb-0">
                            <li className="page-item disabled"><button className="page-link border-0 bg-transparent">Previous</button></li>
                            <li className="page-item active"><button className="page-link rounded-circle bg-primary border-0 mx-1">1</button></li>
                            <li className="page-item"><button className="page-link rounded-circle border-0 text-muted mx-1">2</button></li>
                            <li className="page-item"><button className="page-link border-0 bg-transparent text-primary">Next</button></li>
                        </ul>
                    </nav>
                </div>
            </div>

            {/* Add/Edit Teacher Modal */}
            {showModal && (
                <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">{isEditing ? 'Edit Teacher' : 'Add New Teacher'}</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">Full Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Subject</label>
                                            <select
                                                className="form-select"
                                                required
                                                value={formData.subject}
                                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                            >
                                                <option value="">Select Subject</option>
                                                <option value="Mathematics">Mathematics</option>
                                                <option value="Science">Science</option>
                                                <option value="English">English</option>
                                                <option value="History">History</option>
                                                <option value="Computer Science">Computer Science</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Qualification</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                required
                                                value={formData.qualification}
                                                onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Email Address</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Contact Number</label>
                                        <input
                                            type="tel"
                                            className="form-control"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary">{isEditing ? 'Update Teacher' : 'Add Teacher'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TeacherList;
