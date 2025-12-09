import React, { useState } from 'react';

const AdmissionForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        dob: '',
        gender: '',
        address: '',
        fatherName: '',
        motherName: '',
        fatherPhone: '',
        motherPhone: '',
        fatherEmail: '',
        motherEmail: '',
        admissionClass: '',
        section: '',
        admissionDate: new Date().toISOString().split('T')[0],
        academicYear: '2023-2024'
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
        console.log('Form Data Submitted:', formData);
        alert('Admission form submitted successfully!');
    };

    return (
        <div className="container-fluid py-4 bg-light min-vh-100">
            <div className="row justify-content-center">
                <div className="col-lg-10">
                    {/* Header */}
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h2 className="fw-bold text-dark mb-1">New Student Admission</h2>
                            <p className="text-muted mb-0">Enter the student's details to create a new enrollment record.</p>
                        </div>
                        <button className="btn btn-outline-secondary">
                            <i className="bi bi-arrow-left me-2"></i> Back to List
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {/* Student Information Card */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-white border-bottom-0 pt-4 px-4">
                                <div className="d-flex align-items-center">
                                    <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-3 text-primary">
                                        <i className="bi bi-person-vcard fs-4"></i>
                                    </div>
                                    <h5 className="fw-bold mb-0">Student Information</h5>
                                </div>
                            </div>
                            <div className="card-body p-4">
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">First Name</label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg bg-light border-0"
                                            placeholder="e.g. John"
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
                                            placeholder="e.g. Doe"
                                            name="lastName"
                                            value={formData.lastName}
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

                        {/* Parent Information Card */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-white border-bottom-0 pt-4 px-4">
                                <div className="d-flex align-items-center">
                                    <div className="bg-success bg-opacity-10 p-2 rounded-circle me-3 text-success">
                                        <i className="bi bi-people fs-4"></i>
                                    </div>
                                    <h5 className="fw-bold mb-0">Parent / Guardian Details</h5>
                                </div>
                            </div>
                            <div className="card-body p-4">
                                <div className="row g-4">
                                    {/* Father's Details */}
                                    <div className="col-md-6">
                                        <h6 className="fw-bold text-muted mb-3 border-bottom pb-2">Father's Information</h6>
                                        <div className="mb-3">
                                            <label className="form-label fw-semibold text-secondary small text-uppercase">Father's Name</label>
                                            <input
                                                type="text"
                                                className="form-control bg-light border-0"
                                                name="fatherName"
                                                value={formData.fatherName}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label fw-semibold text-secondary small text-uppercase">Phone Number</label>
                                            <input
                                                type="tel"
                                                className="form-control bg-light border-0"
                                                name="fatherPhone"
                                                value={formData.fatherPhone}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="mb-0">
                                            <label className="form-label fw-semibold text-secondary small text-uppercase">Email Address</label>
                                            <input
                                                type="email"
                                                className="form-control bg-light border-0"
                                                name="fatherEmail"
                                                value={formData.fatherEmail}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>

                                    {/* Mother's Details */}
                                    <div className="col-md-6">
                                        <h6 className="fw-bold text-muted mb-3 border-bottom pb-2">Mother's Information</h6>
                                        <div className="mb-3">
                                            <label className="form-label fw-semibold text-secondary small text-uppercase">Mother's Name</label>
                                            <input
                                                type="text"
                                                className="form-control bg-light border-0"
                                                name="motherName"
                                                value={formData.motherName}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label fw-semibold text-secondary small text-uppercase">Phone Number</label>
                                            <input
                                                type="tel"
                                                className="form-control bg-light border-0"
                                                name="motherPhone"
                                                value={formData.motherPhone}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="mb-0">
                                            <label className="form-label fw-semibold text-secondary small text-uppercase">Email Address</label>
                                            <input
                                                type="email"
                                                className="form-control bg-light border-0"
                                                name="motherEmail"
                                                value={formData.motherEmail}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Enrollment Details Card */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-white border-bottom-0 pt-4 px-4">
                                <div className="d-flex align-items-center">
                                    <div className="bg-warning bg-opacity-10 p-2 rounded-circle me-3 text-warning">
                                        <i className="bi bi-mortarboard fs-4"></i>
                                    </div>
                                    <h5 className="fw-bold mb-0">Enrollment Details</h5>
                                </div>
                            </div>
                            <div className="card-body p-4">
                                <div className="row g-4">
                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Admission Class</label>
                                        <select
                                            className="form-select form-select-lg bg-light border-0"
                                            name="admissionClass"
                                            value={formData.admissionClass}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select Class</option>
                                            <option value="1">Class 1</option>
                                            <option value="2">Class 2</option>
                                            <option value="3">Class 3</option>
                                            <option value="4">Class 4</option>
                                            <option value="5">Class 5</option>
                                            <option value="6">Class 6</option>
                                            <option value="7">Class 7</option>
                                            <option value="8">Class 8</option>
                                            <option value="9">Class 9</option>
                                            <option value="10">Class 10</option>
                                            <option value="11">Class 11</option>
                                            <option value="12">Class 12</option>
                                        </select>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Section</label>
                                        <select
                                            className="form-select form-select-lg bg-light border-0"
                                            name="section"
                                            value={formData.section}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Section</option>
                                            <option value="A">Section A</option>
                                            <option value="B">Section B</option>
                                            <option value="C">Section C</option>
                                        </select>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Academic Year</label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg bg-light border-0"
                                            name="academicYear"
                                            value={formData.academicYear}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Admission Date</label>
                                        <input
                                            type="date"
                                            className="form-control form-control-lg bg-light border-0"
                                            name="admissionDate"
                                            value={formData.admissionDate}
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
                                <i className="bi bi-check-circle-fill me-2"></i> Submit Admission
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdmissionForm;
