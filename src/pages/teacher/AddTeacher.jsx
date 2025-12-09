import React, { useState } from 'react';

const AddTeacher = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        dob: '',
        gender: '',
        address: '',
        qualification: '',
        experience: '',
        designation: '',
        joiningDate: new Date().toISOString().split('T')[0],
        department: '',
        subjects: ''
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
        console.log('Teacher Data Submitted:', formData);
        alert('Teacher added successfully!');
    };

    return (
        <div className="container-fluid py-4 bg-light min-vh-100">
            <div className="row justify-content-center">
                <div className="col-lg-10">
                    {/* Header */}
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h2 className="fw-bold text-dark mb-1">Add New Teacher</h2>
                            <p className="text-muted mb-0">Onboard a new faculty member to the institution.</p>
                        </div>
                        <button className="btn btn-outline-secondary">
                            <i className="bi bi-arrow-left me-2"></i> Back to List
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {/* Personal Information Card */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-white border-bottom-0 pt-4 px-4">
                                <div className="d-flex align-items-center">
                                    <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-3 text-primary">
                                        <i className="bi bi-person-badge fs-4"></i>
                                    </div>
                                    <h5 className="fw-bold mb-0">Personal Information</h5>
                                </div>
                            </div>
                            <div className="card-body p-4">
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">First Name</label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg bg-light border-0"
                                            placeholder="e.g. Sarah"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Last Name</label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg bg-light border-0"
                                            placeholder="e.g. Connor"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Email Address</label>
                                        <input
                                            type="email"
                                            className="form-control form-control-lg bg-light border-0"
                                            placeholder="sarah@example.com"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Phone Number</label>
                                        <input
                                            type="tel"
                                            className="form-control form-control-lg bg-light border-0"
                                            placeholder="+1 234 567 890"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Date of Birth</label>
                                        <input
                                            type="date"
                                            className="form-control form-control-lg bg-light border-0"
                                            name="dob"
                                            value={formData.dob}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Gender</label>
                                        <select
                                            className="form-select form-select-lg bg-light border-0"
                                            name="gender"
                                            value={formData.gender}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select Gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Residential Address</label>
                                        <textarea
                                            className="form-control bg-light border-0"
                                            rows="3"
                                            placeholder="Enter full address..."
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                        ></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Professional Details Card */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-white border-bottom-0 pt-4 px-4">
                                <div className="d-flex align-items-center">
                                    <div className="bg-success bg-opacity-10 p-2 rounded-circle me-3 text-success">
                                        <i className="bi bi-briefcase fs-4"></i>
                                    </div>
                                    <h5 className="fw-bold mb-0">Professional Details</h5>
                                </div>
                            </div>
                            <div className="card-body p-4">
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Highest Qualification</label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg bg-light border-0"
                                            placeholder="e.g. M.Sc. Mathematics"
                                            name="qualification"
                                            value={formData.qualification}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Experience (Years)</label>
                                        <input
                                            type="number"
                                            className="form-control form-control-lg bg-light border-0"
                                            placeholder="e.g. 5"
                                            name="experience"
                                            value={formData.experience}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Designation</label>
                                        <select
                                            className="form-select form-select-lg bg-light border-0"
                                            name="designation"
                                            value={formData.designation}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Designation</option>
                                            <option value="Senior Teacher">Senior Teacher</option>
                                            <option value="Assistant Teacher">Assistant Teacher</option>
                                            <option value="Guest Lecturer">Guest Lecturer</option>
                                            <option value="Lab Assistant">Lab Assistant</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Joining Date</label>
                                        <input
                                            type="date"
                                            className="form-control form-control-lg bg-light border-0"
                                            name="joiningDate"
                                            value={formData.joiningDate}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Academic Information Card */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-white border-bottom-0 pt-4 px-4">
                                <div className="d-flex align-items-center">
                                    <div className="bg-warning bg-opacity-10 p-2 rounded-circle me-3 text-warning">
                                        <i className="bi bi-book fs-4"></i>
                                    </div>
                                    <h5 className="fw-bold mb-0">Academic Information</h5>
                                </div>
                            </div>
                            <div className="card-body p-4">
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Department</label>
                                        <select
                                            className="form-select form-select-lg bg-light border-0"
                                            name="department"
                                            value={formData.department}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Department</option>
                                            <option value="Science">Science</option>
                                            <option value="Mathematics">Mathematics</option>
                                            <option value="English">English</option>
                                            <option value="Social Studies">Social Studies</option>
                                            <option value="Arts">Arts</option>
                                            <option value="Sports">Sports</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Subjects to Teach</label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg bg-light border-0"
                                            placeholder="e.g. Physics, Chemistry (Comma separated)"
                                            name="subjects"
                                            value={formData.subjects}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="d-flex justify-content-end gap-3 mb-5">
                            <button type="button" className="btn btn-light btn-lg px-4 rounded-pill">Cancel</button>
                            <button type="submit" className="btn btn-primary btn-lg px-5 rounded-pill shadow-sm">
                                <i className="bi bi-check-circle-fill me-2"></i> Add Teacher
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddTeacher;
