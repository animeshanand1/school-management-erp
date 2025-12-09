import React from 'react';

const BulkAdmission = () => {
    return (
        <div className="container-fluid">
            <h2 className="mb-4">Bulk Admission</h2>
            <div className="card">
                <div className="card-body">
                    <p>Upload a CSV file to import multiple students at once.</p>
                    <div className="mb-3">
                        <label htmlFor="formFile" className="form-label">Select CSV File</label>
                        <input className="form-control" type="file" id="formFile" accept=".csv" />
                    </div>
                    <button className="btn btn-success">Upload and Import</button>
                    <div className="mt-3">
                        <a href="#" className="text-decoration-none">Download Sample CSV</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BulkAdmission;
