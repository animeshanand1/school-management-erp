import React, { useState } from 'react';

const AssignRoute = () => {
    const [formData, setFormData] = useState({
        routeId: '',
        vehicleId: '',
        driverId: '',
        startTime: '',
        notes: ''
    });

    const [activeField, setActiveField] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would be an API call
        alert(`Route Assignment Confirmed!\n\nRoute: ${formData.routeId}\nVehicle: ${formData.vehicleId}\nDriver: ${formData.driverId}`);
    };

    const getRouteDetails = (id) => {
        const routes = {
            'Route 101': { zone: 'North Zone', stops: 12, distance: '15 km', start: 'Central Station', end: 'North Campus' },
            'Route 102': { zone: 'South Zone', stops: 9, distance: '8 km', start: 'City Plaza', end: 'South Heights' },
            'Route 103': { zone: 'East Zone', stops: 14, distance: '18 km', start: 'Main Depot', end: 'East Valley' },
            'Route 104': { zone: 'West Zone', stops: 10, distance: '12 km', start: 'Old Town', end: 'West Lake' },
        };
        return routes[id] || { zone: 'Select a Route', stops: '-', distance: '-', start: 'Start Point', end: 'Destination' };
    };

    const routeInfo = getRouteDetails(formData.routeId);

    return (
        <div className="container-fluid p-4 fade-in" style={{ minHeight: '100vh' }}>
            {/* Header Section */}
            <div className="row mb-4 align-items-center">
                <div className="col">
                    <h2 className="fw-bold text-gradient mb-1">Route Assignment</h2>
                    <p className="text-muted mb-0">Manage daily transport allocations efficiently.</p>
                </div>
            </div>

            <div className="row g-4">
                {/* Form Section */}
                <div className="col-lg-7">
                    <div className="card border-0 shadow-lg h-100 overflow-hidden" style={{ borderRadius: '20px' }}>
                        <div className="card-header border-0 bg-white pt-4 px-4 pb-0">
                            <div className="d-flex align-items-center">
                                <div className="icon-square bg-primary-subtle text-primary rounded-4 p-3 me-3">
                                    <i className="bi bi-bus-front fs-4"></i>
                                </div>
                                <div>
                                    <h5 className="fw-bold mb-1">Assignment Details</h5>
                                    <small className="text-muted">Fill in the schedule information below</small>
                                </div>
                            </div>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="row g-4">
                                    <div className="col-12">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Route Configuration</label>
                                        <div className={`input-group p-1 border rounded-3 ${activeField === 'routeId' ? 'border-primary ring-2' : 'border-light-subtle'}`} style={{ transition: 'all 0.2s' }}>
                                            <span className="input-group-text border-0 bg-transparent text-muted"><i className="bi bi-map"></i></span>
                                            <select
                                                className="form-select border-0 shadow-none bg-transparent fw-medium"
                                                name="routeId"
                                                value={formData.routeId}
                                                onChange={handleChange}
                                                onFocus={() => setActiveField('routeId')}
                                                onBlur={() => setActiveField(null)}
                                                required
                                            >
                                                <option value="">Select Route Path...</option>
                                                <option value="Route 101">Route 101 (North Zone)</option>
                                                <option value="Route 102">Route 102 (South Zone)</option>
                                                <option value="Route 103">Route 103 (East Zone)</option>
                                                <option value="Route 104">Route 104 (West Zone)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Vehicle</label>
                                        <div className={`input-group p-1 border rounded-3 ${activeField === 'vehicleId' ? 'border-primary ring-2' : 'border-light-subtle'}`}>
                                            <span className="input-group-text border-0 bg-transparent text-muted"><i className="bi bi-truck"></i></span>
                                            <select
                                                className="form-select border-0 shadow-none bg-transparent"
                                                name="vehicleId"
                                                value={formData.vehicleId}
                                                onChange={handleChange}
                                                onFocus={() => setActiveField('vehicleId')}
                                                onBlur={() => setActiveField(null)}
                                                required
                                            >
                                                <option value="">Choose Vehicle...</option>
                                                <option value="BUS-01">BUS-01 (50 Seater)</option>
                                                <option value="BUS-02">BUS-02 (50 Seater)</option>
                                                <option value="VAN-01">VAN-01 (15 Seater)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Driver</label>
                                        <div className={`input-group p-1 border rounded-3 ${activeField === 'driverId' ? 'border-primary ring-2' : 'border-light-subtle'}`}>
                                            <span className="input-group-text border-0 bg-transparent text-muted"><i className="bi bi-person-badge"></i></span>
                                            <select
                                                className="form-select border-0 shadow-none bg-transparent"
                                                name="driverId"
                                                value={formData.driverId}
                                                onChange={handleChange}
                                                onFocus={() => setActiveField('driverId')}
                                                onBlur={() => setActiveField(null)}
                                                required
                                            >
                                                <option value="">Choose Driver...</option>
                                                <option value="D-001">John Doe (Senior)</option>
                                                <option value="D-002">Jane Smith</option>
                                                <option value="D-003">Mike Johnson</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Departure Time</label>
                                        <div className={`input-group p-1 border rounded-3 ${activeField === 'startTime' ? 'border-primary ring-2' : 'border-light-subtle'}`}>
                                            <span className="input-group-text border-0 bg-transparent text-muted"><i className="bi bi-alarm"></i></span>
                                            <input
                                                type="time"
                                                className="form-control border-0 shadow-none bg-transparent"
                                                name="startTime"
                                                value={formData.startTime}
                                                onChange={handleChange}
                                                onFocus={() => setActiveField('startTime')}
                                                onBlur={() => setActiveField(null)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase">Special Instructions</label>
                                        <textarea
                                            className={`form-control border rounded-3 border-light-subtle`}
                                            style={{ resize: 'none' }}
                                            rows="3"
                                            name="notes"
                                            value={formData.notes}
                                            onChange={handleChange}
                                            placeholder="E.g., Wait for sports team, Detour for roadwork..."
                                        ></textarea>
                                    </div>

                                    <div className="col-12 pt-3">
                                        <div className="d-flex gap-3">
                                            <button type="submit" className="btn btn-primary px-5 py-2 rounded-pill fw-bold shadow-sm flex-grow-1 flex-md-grow-0">
                                                <i className="bi bi-check-lg me-2"></i>Confirm Assignment
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-light px-4 py-2 rounded-pill fw-semibold text-muted border"
                                                onClick={() => setFormData({ routeId: '', vehicleId: '', driverId: '', startTime: '', notes: '' })}
                                            >
                                                Reset
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Summary Section - Visual Feedback */}
                <div className="col-lg-5">
                    <div className="card border-0 shadow-sm h-100 bg-gradient-primary text-white position-relative overflow-hidden" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                        {/* Decorative Circles */}
                        <div className="position-absolute top-0 end-0 translate-middle-x rounded-circle bg-white opacity-10" style={{ width: '300px', height: '300px', right: '-100px', top: '-100px' }}></div>

                        <div className="card-body p-4 d-flex flex-column z-1">
                            <h5 className="fw-bold mb-4 border-bottom border-white border-opacity-25 pb-3">
                                <i className="bi bi-map me-2"></i>Route Roadmap
                            </h5>

                            <div className="flex-grow-1 overflow-auto custom-scrollbar pe-2">
                                {/* Roadmap Timeline */}
                                <div className="position-relative ps-4 border-start border-2 border-white border-opacity-25 ms-3 my-2">

                                    {/* Stop 1: Start Point */}
                                    <div className="position-absolute top-0 start-0 translate-middle-x bg-white text-primary rounded-circle shadow-sm d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', left: '-1px' }}>
                                        <i className="bi bi-geo-alt-fill fs-6"></i>
                                    </div>
                                    <div className="mb-5 ps-3">
                                        <small className="text-white-50 text-uppercase fw-bold" style={{ fontSize: '0.75rem' }}>Start Point</small>
                                        <h5 className="fw-bold text-white mb-0">{routeInfo.start}</h5>
                                        <div className="badge bg-white bg-opacity-25 mt-1 border border-white border-opacity-25">
                                            <i className="bi bi-clock me-1"></i>
                                            {formData.startTime || '--:--'}
                                        </div>
                                    </div>

                                    {/* Mid-Point: Resources */}
                                    <div className="position-absolute start-0 translate-middle-x bg-white text-primary rounded-circle shadow-sm d-flex align-items-center justify-content-center" style={{ top: '38%', width: '32px', height: '32px', left: '-1px' }}>
                                        <i className="bi bi-bus-front-fill fs-6"></i>
                                    </div>
                                    <div className="mb-5 ps-3 pt-1">
                                        <small className="text-white-50 text-uppercase fw-bold" style={{ fontSize: '0.75rem' }}>Resource Allocation</small>

                                        {/* Vehicle Card */}
                                        <div className={`p-3 rounded-3 mb-2 mt-2 transition-all ${formData.vehicleId ? 'bg-white text-dark shadow-sm' : 'bg-black bg-opacity-10 text-white-50 border border-white border-opacity-10'}`}>
                                            <div className="d-flex align-items-center">
                                                <div className={`rounded-circle p-2 me-3 ${formData.vehicleId ? 'bg-primary bg-opacity-10 text-primary' : 'bg-transparent border border-white border-opacity-25'}`}>
                                                    <i className="bi bi-truck fs-5"></i>
                                                </div>
                                                <div>
                                                    <div className="fw-bold lh-1">{formData.vehicleId || 'No Vehicle'}</div>
                                                    <small className={`d-block mt-1 ${formData.vehicleId ? 'text-muted' : 'text-white-50'}`} style={{ fontSize: '0.75rem' }}>Assigned Vehicle</small>
                                                </div>
                                                {formData.vehicleId && <i className="bi bi-check-circle-fill text-success ms-auto fs-5"></i>}
                                            </div>
                                        </div>

                                        {/* Driver Card */}
                                        <div className={`p-3 rounded-3 transition-all ${formData.driverId ? 'bg-white text-dark shadow-sm' : 'bg-black bg-opacity-10 text-white-50 border border-white border-opacity-10'}`}>
                                            <div className="d-flex align-items-center">
                                                <div className={`rounded-circle p-2 me-3 ${formData.driverId ? 'bg-primary bg-opacity-10 text-primary' : 'bg-transparent border border-white border-opacity-25'}`}>
                                                    <i className="bi bi-person-fill fs-5"></i>
                                                </div>
                                                <div>
                                                    <div className="fw-bold lh-1">{formData.driverId || 'No Driver'}</div>
                                                    <small className={`d-block mt-1 ${formData.driverId ? 'text-muted' : 'text-white-50'}`} style={{ fontSize: '0.75rem' }}>Assigned Driver</small>
                                                </div>
                                                {formData.driverId && <i className="bi bi-check-circle-fill text-success ms-auto fs-5"></i>}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Stop 3: End Point */}
                                    <div className="position-absolute start-0 translate-middle-x bg-white text-primary rounded-circle shadow-sm d-flex align-items-center justify-content-center" style={{ bottom: '0', width: '32px', height: '32px', left: '-1px' }}>
                                        <i className="bi bi-flag-fill fs-6"></i>
                                    </div>
                                    <div className="ps-3 pt-2">
                                        <small className="text-white-50 text-uppercase fw-bold" style={{ fontSize: '0.75rem' }}>Destination</small>
                                        <h5 className="fw-bold text-white mb-1">{routeInfo.end}</h5>
                                        <div className="d-flex gap-2 mt-2">
                                            <span className="badge bg-black bg-opacity-25 border border-white border-opacity-10">
                                                <i className="bi bi-layers me-1"></i>{routeInfo.zone}
                                            </span>
                                            <span className="badge bg-black bg-opacity-25 border border-white border-opacity-10">
                                                <i className="bi bi-signpost-split me-1"></i>{routeInfo.distance}
                                            </span>
                                            <span className="badge bg-black bg-opacity-25 border border-white border-opacity-10">
                                                <i className="bi bi-stop-circle me-1"></i>{routeInfo.stops} Stops
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AssignRoute;
