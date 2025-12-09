import React from 'react';

const TrackFleet = () => {
    const fleetData = [
        { id: 'BUS-01', driver: 'John Doe', location: 'Main St. & 5th Ave', status: 'Moving', speed: '45 km/h', lastUpdate: '2 mins ago' },
        { id: 'BUS-02', driver: 'Jane Smith', location: 'School Campus', status: 'Stopped', speed: '0 km/h', lastUpdate: 'Just now' },
        { id: 'BUS-03', driver: 'Mike Johnson', location: 'Highway 101', status: 'Moving', speed: '60 km/h', lastUpdate: '5 mins ago' },
        { id: 'VAN-01', driver: 'Sarah Williams', location: 'Oak Street', status: 'Idle', speed: '0 km/h', lastUpdate: '10 mins ago' },
    ];

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <h2 className="fw-bold text-primary mb-4">Track Fleet</h2>

            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '15px', height: '500px' }}>
                        <div className="card-body p-0 overflow-hidden" style={{ borderRadius: '15px' }}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d77.06889754721313!3d28.52758200617607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sDelhi!5e0!3m2!1sen!2sin!4v1701684000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Fleet Map"
                            ></iframe>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Live Fleet Status</h5>
                        </div>
                        <div className="card-body p-0">
                            <div className="list-group list-group-flush">
                                {fleetData.map((vehicle) => (
                                    <div key={vehicle.id} className="list-group-item border-0 px-4 py-3">
                                        <div className="d-flex justify-content-between align-items-center mb-1">
                                            <h6 className="mb-0 fw-bold">{vehicle.id}</h6>
                                            <span className={`badge bg-${vehicle.status === 'Moving' ? 'success' : vehicle.status === 'Stopped' ? 'primary' : 'warning'} rounded-pill`}>
                                                {vehicle.status}
                                            </span>
                                        </div>
                                        <p className="small text-muted mb-1"><i className="bi bi-person me-1"></i> {vehicle.driver}</p>
                                        <p className="small text-muted mb-1"><i className="bi bi-geo-alt me-1"></i> {vehicle.location}</p>
                                        <div className="d-flex justify-content-between small text-muted">
                                            <span>Speed: {vehicle.speed}</span>
                                            <span>Updated: {vehicle.lastUpdate}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrackFleet;
