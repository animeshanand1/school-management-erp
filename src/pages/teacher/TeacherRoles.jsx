import React from 'react';

const TeacherRoles = () => {
    return (
        <div className="container-fluid">
            <h2 className="mb-4">Teacher Roles & Permissions</h2>
            <div className="row">
                <div className="col-md-4 mb-4">
                    <div className="card h-100">
                        <div className="card-body">
                            <h5 className="card-title">Class Teacher</h5>
                            <p className="card-text">Can manage attendance, marks, and reports for their assigned class.</p>
                            <ul className="list-group list-group-flush mb-3">
                                <li className="list-group-item"><i className="bi bi-check-circle text-success me-2"></i> Take Attendance</li>
                                <li className="list-group-item"><i className="bi bi-check-circle text-success me-2"></i> Enter Marks</li>
                                <li className="list-group-item"><i className="bi bi-check-circle text-success me-2"></i> Generate Reports</li>
                            </ul>
                            <button className="btn btn-outline-primary">Manage Users</button>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-4">
                    <div className="card h-100">
                        <div className="card-body">
                            <h5 className="card-title">Subject Teacher</h5>
                            <p className="card-text">Can manage marks and assignments for their specific subjects.</p>
                            <ul className="list-group list-group-flush mb-3">
                                <li className="list-group-item"><i className="bi bi-x-circle text-danger me-2"></i> Take Attendance</li>
                                <li className="list-group-item"><i className="bi bi-check-circle text-success me-2"></i> Enter Marks</li>
                                <li className="list-group-item"><i className="bi bi-check-circle text-success me-2"></i> Create Assignments</li>
                            </ul>
                            <button className="btn btn-outline-primary">Manage Users</button>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-4">
                    <div className="card h-100">
                        <div className="card-body">
                            <h5 className="card-title">Head of Department</h5>
                            <p className="card-text">Can oversee all teachers within their department.</p>
                            <ul className="list-group list-group-flush mb-3">
                                <li className="list-group-item"><i className="bi bi-check-circle text-success me-2"></i> View All Marks</li>
                                <li className="list-group-item"><i className="bi bi-check-circle text-success me-2"></i> Approve Lesson Plans</li>
                                <li className="list-group-item"><i className="bi bi-check-circle text-success me-2"></i> Department Reports</li>
                            </ul>
                            <button className="btn btn-outline-primary">Manage Users</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherRoles;
