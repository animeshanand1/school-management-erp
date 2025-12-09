import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addNotice, deleteNotice, updateNotice } from '../../store/slices/noticeSlice';

const NoticeBoard = () => {
    const notices = useSelector((state) => state.notices.notices);
    const dispatch = useDispatch();
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentId, setCurrentId] = useState(null);
    const [formData, setFormData] = useState({ title: '', content: '', type: 'General', author: 'Admin' });

    const handleOpenModal = (notice = null) => {
        if (notice) {
            setIsEditing(true);
            setCurrentId(notice.id);
            setFormData({
                title: notice.title,
                content: notice.content,
                type: notice.type,
                author: notice.author
            });
        } else {
            setIsEditing(false);
            setCurrentId(null);
            setFormData({ title: '', content: '', type: 'General', author: 'Admin' });
        }
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing) {
            dispatch(updateNotice({
                id: currentId,
                ...formData,
                date: new Date().toISOString().split('T')[0] // Update date on edit
            }));
        } else {
            dispatch(addNotice(formData));
        }
        setShowModal(false);
        setFormData({ title: '', content: '', type: 'General', author: 'Admin' });
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this notice?')) {
            dispatch(deleteNotice(id));
        }
    };

    const getBadgeColor = (type) => {
        switch (type) {
            case 'Urgent': return 'danger';
            case 'Event': return 'success';
            case 'Holiday': return 'info';
            case 'Academic': return 'primary';
            default: return 'secondary';
        }
    };

    return (
        <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold text-primary">Notice Board</h2>
                <button className="btn btn-primary" onClick={() => handleOpenModal()}>
                    <i className="bi bi-plus-lg me-2"></i>Post New Notice
                </button>
            </div>

            <div className="row">
                {notices.map((notice) => (
                    <div key={notice.id} className="col-md-6 col-lg-4 mb-4">
                        <div className="card h-100 shadow-sm border-0 hover-shadow transition-all">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-start mb-3">
                                    <span className={`badge bg-${getBadgeColor(notice.type)} rounded-pill`}>{notice.type}</span>
                                    <div className="dropdown">
                                        <button className="btn btn-link text-muted p-0" type="button" data-bs-toggle="dropdown">
                                            <i className="bi bi-three-dots-vertical"></i>
                                        </button>
                                        <ul className="dropdown-menu dropdown-menu-end">
                                            <li>
                                                <button className="dropdown-item" onClick={() => handleOpenModal(notice)}>
                                                    <i className="bi bi-pencil me-2"></i>Edit
                                                </button>
                                            </li>
                                            <li>
                                                <button className="dropdown-item text-danger" onClick={() => handleDelete(notice.id)}>
                                                    <i className="bi bi-trash me-2"></i>Delete
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <h5 className="card-title fw-bold mb-2">{notice.title}</h5>
                                <p className="card-text text-muted mb-4">{notice.content}</p>
                                <div className="d-flex justify-content-between align-items-center mt-auto">
                                    <small className="text-muted">
                                        <i className="bi bi-person-circle me-1"></i> {notice.author}
                                    </small>
                                    <small className="text-muted">
                                        <i className="bi bi-calendar3 me-1"></i> {notice.date}
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add/Edit Notice Modal */}
            {showModal && (
                <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">{isEditing ? 'Edit Notice' : 'Post New Notice'}</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">Title</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            required
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Type</label>
                                        <select
                                            className="form-select"
                                            value={formData.type}
                                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        >
                                            <option value="General">General</option>
                                            <option value="Urgent">Urgent</option>
                                            <option value="Event">Event</option>
                                            <option value="Holiday">Holiday</option>
                                            <option value="Academic">Academic</option>
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Content</label>
                                        <textarea
                                            className="form-control"
                                            rows="4"
                                            required
                                            value={formData.content}
                                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                        ></textarea>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary">{isEditing ? 'Update Notice' : 'Post Notice'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NoticeBoard;
