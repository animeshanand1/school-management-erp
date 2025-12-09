import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addExam } from '../../store/slices/examSlice';

const CreateExam = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        type: 'Theory',
        class: '',
        section: 'All',
        subject: '',
        date: '',
        startTime: '',
        duration: '',
        maxMarks: '',
        passingMarks: '',
        description: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Dispatch addExam action
        dispatch(addExam({
            ...formData,
            status: 'Scheduled' // Default status
        }));
        alert('Exam created successfully!');
        navigate('/academics/exams/list');
    };

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-primary mb-1">Create New Exam</h2>
                    <p className="text-muted mb-0">Schedule a new examination with detailed configurations.</p>
                </div>
                <button className="btn btn-light text-primary fw-bold rounded-pill px-4" onClick={() => navigate('/academics/exams/list')}>
                    <i className="bi bi-arrow-left me-2"></i>Back to List
                </button>
            </div>

            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <h5 className="fw-bold text-muted mb-4 text-uppercase small border-bottom pb-2">Basic Information</h5>
                                <div className="row g-3 mb-4">
                                    <div className="col-md-8">
                                        <label className="form-label fw-bold small text-muted">Exam Name</label>
                                        <input
                                            type="text"
                                            className="form-control bg-body-tertiary border-0"
                                            name="name"
                                            placeholder="e.g. Mid-Term Mathematics Exam 2024"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold small text-muted">Exam Type</label>
                                        <select
                                            className="form-select bg-body-tertiary border-0"
                                            name="type"
                                            value={formData.type}
                                            onChange={handleChange}
                                        >
                                            <option value="Theory">Theory</option>
                                            <option value="Practical">Practical</option>
                                            <option value="Viva">Viva</option>
                                            <option value="Online">Online Quiz</option>
                                        </select>
                                    </div>
                                </div>

                                <h5 className="fw-bold text-muted mb-4 text-uppercase small border-bottom pb-2">Class & Subject</h5>
                                <div className="row g-3 mb-4">
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold small text-muted">Class</label>
                                        <select
                                            className="form-select bg-body-tertiary border-0"
                                            name="class"
                                            required
                                            value={formData.class}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Class</option>
                                            <option value="9">Class 9</option>
                                            <option value="10">Class 10</option>
                                            <option value="11">Class 11</option>
                                            <option value="12">Class 12</option>
                                        </select>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold small text-muted">Section</label>
                                        <select
                                            className="form-select bg-body-tertiary border-0"
                                            name="section"
                                            value={formData.section}
                                            onChange={handleChange}
                                        >
                                            <option value="All">All Sections</option>
                                            <option value="A">Section A</option>
                                            <option value="B">Section B</option>
                                            <option value="C">Section C</option>
                                        </select>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold small text-muted">Subject</label>
                                        <input
                                            type="text"
                                            className="form-control bg-body-tertiary border-0"
                                            name="subject"
                                            placeholder="e.g. Physics"
                                            required
                                            value={formData.subject}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <h5 className="fw-bold text-muted mb-4 text-uppercase small border-bottom pb-2">Schedule & Marks</h5>
                                <div className="row g-3 mb-4">
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold small text-muted">Date</label>
                                        <input
                                            type="date"
                                            className="form-control bg-body-tertiary border-0"
                                            name="date"
                                            required
                                            value={formData.date}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold small text-muted">Start Time</label>
                                        <input
                                            type="time"
                                            className="form-control bg-body-tertiary border-0"
                                            name="startTime"
                                            required
                                            value={formData.startTime}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold small text-muted">Duration (mins)</label>
                                        <input
                                            type="number"
                                            className="form-control bg-body-tertiary border-0"
                                            name="duration"
                                            placeholder="e.g. 180"
                                            required
                                            value={formData.duration}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small text-muted">Max Marks</label>
                                        <input
                                            type="number"
                                            className="form-control bg-body-tertiary border-0"
                                            name="maxMarks"
                                            placeholder="e.g. 100"
                                            required
                                            value={formData.maxMarks}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small text-muted">Passing Marks</label>
                                        <input
                                            type="number"
                                            className="form-control bg-body-tertiary border-0"
                                            name="passingMarks"
                                            placeholder="e.g. 33"
                                            required
                                            value={formData.passingMarks}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <h5 className="fw-bold text-muted mb-4 text-uppercase small border-bottom pb-2">Additional Details</h5>
                                <div className="mb-4">
                                    <label className="form-label fw-bold small text-muted">Syllabus / Description</label>
                                    <textarea
                                        className="form-control bg-body-tertiary border-0"
                                        rows="4"
                                        name="description"
                                        placeholder="Enter exam syllabus or instructions here..."
                                        value={formData.description}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>

                                <div className="d-flex justify-content-end gap-3">
                                    <button type="button" className="btn btn-light rounded-pill px-4" onClick={() => navigate('/academics/exams/list')}>Cancel</button>
                                    <button type="submit" className="btn btn-primary rounded-pill px-5 shadow-sm">
                                        <i className="bi bi-check2-circle me-2"></i>Create Exam
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateExam;
