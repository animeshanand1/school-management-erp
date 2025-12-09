import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateSettings } from '../../store/slices/settingsSlice';

const Settings = () => {
    const dispatch = useDispatch();
    const { appName, appLogo } = useSelector((state) => state.settings);

    const [name, setName] = useState(appName);
    const [logo, setLogo] = useState(appLogo);
    const [previewLogo, setPreviewLogo] = useState(appLogo);

    const handleSave = (e) => {
        e.preventDefault();
        dispatch(updateSettings({ appName: name, appLogo: logo }));
        alert('Settings updated successfully!');
    };

    const handleLogoChange = (e) => {
        const url = e.target.value;
        setLogo(url);
        setPreviewLogo(url);
    };

    return (
        <div className="container-fluid py-4">
            <div className="row mb-4">
                <div className="col">
                    <h2 className="fw-bold text-gradient">Application Settings</h2>
                    <p className="text-muted">Configure general application identifiers.</p>
                </div>
            </div>

            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm rounded-4">
                        <div className="card-body p-5">
                            <form onSubmit={handleSave}>
                                <h5 className="mb-4 fw-bold">General Configuration</h5>

                                <div className="mb-4">
                                    <label className="form-label text-muted">Application Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter App Name"
                                    />
                                    <div className="form-text">This name will appear in the sidebar and browser title.</div>
                                </div>

                                <div className="mb-4">
                                    <label className="form-label text-muted">Application Logo URL</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-end-0">
                                            <i className="bi bi-link-45deg"></i>
                                        </span>
                                        <input
                                            type="url"
                                            className="form-control border-start-0 ps-0"
                                            value={logo}
                                            onChange={handleLogoChange}
                                            placeholder="https://example.com/logo.png"
                                        />
                                    </div>
                                    <div className="form-text">Provide a direct URL to an image file (PNG, JPG, SVG). Leave empty to use default icon.</div>
                                </div>

                                <div className="mb-4">
                                    <label className="form-label text-muted d-block">Logo Preview</label>
                                    <div className="p-4 border rounded bg-light d-flex align-items-center justify-content-center" style={{ height: '150px' }}>
                                        {previewLogo ? (
                                            <img src={previewLogo} alt="Logo Preview" style={{ maxHeight: '100px', maxWidth: '100%' }} />
                                        ) : (
                                            <div className="text-center text-muted">
                                                <i className="bi bi-bootstrap fs-1 mb-2"></i>
                                                <div>Default Icon</div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="d-grid">
                                    <button type="submit" className="btn btn-primary btn-lg">
                                        Save Changes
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

export default Settings;
