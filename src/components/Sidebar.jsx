import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const [isCollapsed, setIsCollapsed] = React.useState(false);
    const [isDarkMode, setIsDarkMode] = React.useState(false);
    const location = useLocation();
    const { appName, appLogo } = useSelector(state => state.settings);

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
        document.body.setAttribute('data-bs-theme', isDarkMode ? 'light' : 'dark');
    };
    const isActive = (path) => location.pathname === path;

    const [expandedIds, setExpandedIds] = React.useState([]);

    const getInitialExpandedIds = (pathname) => {
        const ids = [];
        if (['/admin', '/teacher', '/student', '/parent'].includes(pathname)) ids.push('dashboardSubmenu');
        if (pathname.includes('/student/')) ids.push('studentSubmenu');
        if (pathname.includes('/teacher/')) ids.push('teacherSubmenu');
        if (pathname.includes('/academics/')) {
            ids.push('academicsSubmenu');
            if (pathname.includes('/academics/attendance/')) ids.push('attendanceSubmenu');
            if (pathname.includes('/academics/exams/')) ids.push('examsSubmenu');
        }
        if (pathname.includes('/pages/')) ids.push('pagesSubmenu');
        return ids;
    };

    React.useEffect(() => {
        setExpandedIds(getInitialExpandedIds(location.pathname));
    }, [location.pathname]);

    const toggleMenu = (e, menuId, level = 'top') => {
        e.preventDefault();
        setExpandedIds(prev => {
            let newIds = [...prev];
            let siblings = [];
            if (level === 'top') {
                siblings = ['dashboardSubmenu', 'studentSubmenu', 'teacherSubmenu', 'academicsSubmenu', 'pagesSubmenu'];
            } else if (level === 'academics') {
                siblings = ['attendanceSubmenu', 'examsSubmenu'];
            }

            if (newIds.includes(menuId)) {
                return newIds.filter(id => id !== menuId);
            }

            newIds = newIds.filter(id => !siblings.includes(id));
            newIds.push(menuId);
            return newIds;
        });
    };

    return (
        <div className="d-flex flex-column flex-shrink-0 p-3 text-white sidebar-container" style={{ width: isCollapsed ? '80px' : '280px', height: '100vh', maxHeight: '100vh', overflow: 'hidden', backgroundColor: '#88b074', transition: 'width 0.3s' }}>
            <div className="d-flex align-items-center mb-3 mb-md-0 text-white text-decoration-none justify-content-between flex-shrink-0">
                <div className="d-flex align-items-center overflow-hidden">
                    {appLogo ? (
                        <img src={appLogo} alt="Logo" width="30" height="30" className="me-2 flex-shrink-0" />
                    ) : (
                        <i className="bi bi-bootstrap fs-4 me-2 flex-shrink-0"></i>
                    )}
                    {!isCollapsed && <span className="fs-4 text-nowrap">{appName}</span>}
                </div>
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="btn btn-sm text-white p-0 ms-2"
                    style={{ minWidth: '24px' }}
                >
                    <i className={`bi ${isCollapsed ? 'bi-chevron-right' : 'bi-chevron-left'}`}></i>
                </button>
            </div>
            <hr />
            <ul className="nav nav-pills flex-column mb-auto" style={{ overflowY: 'auto', overflowX: 'hidden', flex: '1 1 auto', minHeight: 0 }}>
                {/* Dashboards Module */}
                <li className="nav-item">
                    <a href="#" onClick={(e) => toggleMenu(e, 'dashboardSubmenu')} className={`nav-link text-white ${expandedIds.includes('dashboardSubmenu') ? '' : 'collapsed'} d-flex align-items-center justify-content-between`}>
                        <div className="d-flex align-items-center">
                            <i className="bi bi-speedometer2 me-2 fs-5"></i>
                            {!isCollapsed && <span>Dashboards</span>}
                        </div>
                        {!isCollapsed && <i className="bi bi-chevron-right sidebar-arrow"></i>}
                    </a>
                    <ul className={`collapse nav flex-column ms-1 ${expandedIds.includes('dashboardSubmenu') ? 'show' : ''}`} id="dashboardSubmenu">
                        <li>
                            <Link to="/admin" className={`nav-link text-white ${isActive('/admin') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-speedometer me-2"></i> {!isCollapsed && 'Admin'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/teacher" className={`nav-link text-white ${isActive('/teacher') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-person-video3 me-2"></i> {!isCollapsed && 'Teacher'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/student" className={`nav-link text-white ${isActive('/student') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-backpack2 me-2"></i> {!isCollapsed && 'Student'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/parent" className={`nav-link text-white ${isActive('/parent') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-people me-2"></i> {!isCollapsed && 'Parent'}
                            </Link>
                        </li>
                    </ul>
                </li>

                {/* School Information System Module */}
                <li className="nav-item">
                    <a href="#" onClick={(e) => toggleMenu(e, 'studentSubmenu')} className={`nav-link text-white ${expandedIds.includes('studentSubmenu') ? '' : 'collapsed'} d-flex align-items-center justify-content-between`}>
                        <div className="d-flex align-items-center">
                            <i className="bi bi-mortarboard me-2 fs-5"></i>
                            {!isCollapsed && <span>Student Information</span>}
                        </div>
                        {!isCollapsed && <i className="bi bi-chevron-right sidebar-arrow"></i>}
                    </a>
                    <ul className={`collapse nav flex-column ms-1 ${expandedIds.includes('studentSubmenu') ? 'show' : ''}`} id="studentSubmenu">
                        <li className="w-100">
                            <Link to="/student/list" className={`nav-link text-white ${isActive('/student/list') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-list-ul me-2"></i> {!isCollapsed && 'Student List'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/student/admission" className={`nav-link text-white ${isActive('/student/admission') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-person-plus me-2"></i> {!isCollapsed && 'Admission Form'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/student/bulk-admission" className={`nav-link text-white ${isActive('/student/bulk-admission') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-file-earmark-spreadsheet me-2"></i> {!isCollapsed && 'Bulk Admission'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/student/promote" className={`nav-link text-white ${isActive('/student/promote') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-arrow-up-circle me-2"></i> {!isCollapsed && 'Promote Students'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/student/profile" className={`nav-link text-white ${isActive('/student/profile') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-person-badge me-2"></i> {!isCollapsed && 'Student Profile'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/student/categories" className={`nav-link text-white ${isActive('/student/categories') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-tags me-2"></i> {!isCollapsed && 'Categories & Houses'}
                            </Link>
                        </li>
                    </ul>
                </li>

                {/* Teacher Module */}
                <li className="nav-item">
                    <a href="#" onClick={(e) => toggleMenu(e, 'teacherSubmenu')} className={`nav-link text-white ${expandedIds.includes('teacherSubmenu') ? '' : 'collapsed'} d-flex align-items-center justify-content-between`}>
                        <div className="d-flex align-items-center">
                            <i className="bi bi-person-workspace me-2 fs-5"></i>
                            {!isCollapsed && <span>Teachers</span>}
                        </div>
                        {!isCollapsed && <i className="bi bi-chevron-right sidebar-arrow"></i>}
                    </a>
                    <ul className={`collapse nav flex-column ms-1 ${expandedIds.includes('teacherSubmenu') ? 'show' : ''}`} id="teacherSubmenu">
                        <li className="w-100">
                            <Link to="/teacher/list" className={`nav-link text-white ${isActive('/teacher/list') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-list-ul me-2"></i> {!isCollapsed && 'Teachers List'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/teacher/add" className={`nav-link text-white ${isActive('/teacher/add') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-person-plus me-2"></i> {!isCollapsed && 'Add Teacher'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/teacher/profile" className={`nav-link text-white ${isActive('/teacher/profile') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-person-badge me-2"></i> {!isCollapsed && 'Teacher Profile'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/teacher/roles" className={`nav-link text-white ${isActive('/teacher/roles') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-shield-lock me-2"></i> {!isCollapsed && 'Teacher Roles'}
                            </Link>
                        </li>
                    </ul>
                </li>

                {/* Academics Module */}
                <li className="nav-item">
                    <a href="#" onClick={(e) => toggleMenu(e, 'academicsSubmenu')} className={`nav-link text-white ${expandedIds.includes('academicsSubmenu') ? '' : 'collapsed'} d-flex align-items-center justify-content-between`}>
                        <div className="d-flex align-items-center">
                            <i className="bi bi-book me-2 fs-5"></i>
                            {!isCollapsed && <span>Academics</span>}
                        </div>
                        {!isCollapsed && <i className="bi bi-chevron-right sidebar-arrow"></i>}
                    </a>
                    <ul className={`collapse nav flex-column ms-1 ${expandedIds.includes('academicsSubmenu') ? 'show' : ''}`} id="academicsSubmenu">

                        {/* Attendance Sub-module */}
                        <li className="w-100">
                            <a href="#" onClick={(e) => toggleMenu(e, 'attendanceSubmenu', 'academics')} className={`nav-link text-white ${expandedIds.includes('attendanceSubmenu') ? '' : 'collapsed'} d-flex align-items-center justify-content-between`}>
                                <div className="d-flex align-items-center">
                                    <i className="bi bi-calendar-check me-2"></i> {!isCollapsed && 'Attendance'}
                                </div>
                                {!isCollapsed && <i className="bi bi-chevron-right sidebar-arrow"></i>}
                            </a>
                            <ul className={`collapse nav flex-column ms-3 ${expandedIds.includes('attendanceSubmenu') ? 'show' : ''}`} id="attendanceSubmenu">
                                <li>
                                    <Link to="/academics/attendance/daily" className={`nav-link text-white ${isActive('/academics/attendance/daily') ? 'active' : ''} d-flex align-items-center`}>
                                        <i className="bi bi-calendar-day me-2"></i> {!isCollapsed && 'Daily Attendance'}
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/academics/attendance/class" className={`nav-link text-white ${isActive('/academics/attendance/class') ? 'active' : ''} d-flex align-items-center`}>
                                        <i className="bi bi-people me-2"></i> {!isCollapsed && 'Class Attendance'}
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/academics/attendance/monthly" className={`nav-link text-white ${isActive('/academics/attendance/monthly') ? 'active' : ''} d-flex align-items-center`}>
                                        <i className="bi bi-calendar-month me-2"></i> {!isCollapsed && 'Monthly Report'}
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        {/* Examinations Sub-module */}
                        <li className="w-100">
                            <a href="#" onClick={(e) => toggleMenu(e, 'examsSubmenu', 'academics')} className={`nav-link text-white ${expandedIds.includes('examsSubmenu') ? '' : 'collapsed'} d-flex align-items-center justify-content-between`}>
                                <div className="d-flex align-items-center">
                                    <i className="bi bi-journal-text me-2"></i> {!isCollapsed && 'Examinations'}
                                </div>
                                {!isCollapsed && <i className="bi bi-chevron-right sidebar-arrow"></i>}
                            </a>
                            <ul className={`collapse nav flex-column ms-3 ${expandedIds.includes('examsSubmenu') ? 'show' : ''}`} id="examsSubmenu">
                                <li>
                                    <Link to="/academics/exams/list" className={`nav-link text-white ${isActive('/academics/exams/list') ? 'active' : ''} d-flex align-items-center`}>
                                        <i className="bi bi-list-check me-2"></i> {!isCollapsed && 'Exam List'}
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/academics/exams/create" className={`nav-link text-white ${isActive('/academics/exams/create') ? 'active' : ''} d-flex align-items-center`}>
                                        <i className="bi bi-plus-circle me-2"></i> {!isCollapsed && 'Create Exam'}
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/academics/exams/marks" className={`nav-link text-white ${isActive('/academics/exams/marks') ? 'active' : ''} d-flex align-items-center`}>
                                        <i className="bi bi-pencil-square me-2"></i> {!isCollapsed && 'Marks Entry'}
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/academics/exams/gradebook" className={`nav-link text-white ${isActive('/academics/exams/gradebook') ? 'active' : ''} d-flex align-items-center`}>
                                        <i className="bi bi-table me-2"></i> {!isCollapsed && 'Gradebook'}
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/academics/exams/report-cards" className={`nav-link text-white ${isActive('/academics/exams/report-cards') ? 'active' : ''} d-flex align-items-center`}>
                                        <i className="bi bi-card-checklist me-2"></i> {!isCollapsed && 'Report Cards'}
                                    </Link>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </li>

                {/* Pages Module */}
                <li className="nav-item">
                    <a href="#" onClick={(e) => toggleMenu(e, 'pagesSubmenu')} className={`nav-link text-white ${expandedIds.includes('pagesSubmenu') ? '' : 'collapsed'} d-flex align-items-center justify-content-between`}>
                        <div className="d-flex align-items-center">
                            <i className="bi bi-file-earmark me-2 fs-5"></i>
                            {!isCollapsed && <span>Pages</span>}
                        </div>
                        {!isCollapsed && <i className="bi bi-chevron-right sidebar-arrow"></i>}
                    </a>
                    <ul className={`collapse nav flex-column ms-1 ${expandedIds.includes('pagesSubmenu') ? 'show' : ''}`} id="pagesSubmenu">
                        <li>
                            <Link to="/pages/login" className={`nav-link text-white ${isActive('/pages/login') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-box-arrow-in-right me-2"></i> {!isCollapsed && 'Login'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/pages/signup" className={`nav-link text-white ${isActive('/pages/signup') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-person-plus me-2"></i> {!isCollapsed && 'Signup'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/pages/404" className={`nav-link text-white ${isActive('/pages/404') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-exclamation-triangle me-2"></i> {!isCollapsed && '404 Page'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/pages/error" className={`nav-link text-white ${isActive('/pages/error') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-exclamation-octagon me-2"></i> {!isCollapsed && 'Error Page'}
                            </Link>
                        </li>
                        <li>
                            <Link to="/pages/notices" className={`nav-link text-white ${isActive('/pages/notices') ? 'active' : ''} d-flex align-items-center`}>
                                <i className="bi bi-megaphone me-2"></i> {!isCollapsed && 'Notice Board'}
                            </Link>
                        </li>
                    </ul>
                </li>


                <li>
                    <Link to="/accountant" className={`nav-link text-white ${isActive('/accountant') ? 'active' : ''} d-flex align-items-center`}>
                        <i className="bi bi-cash-coin me-2 fs-5"></i>
                        {!isCollapsed && <span>Accountant Dashboard</span>}
                    </Link>
                </li>
                <li>
                    <Link to="/librarian" className={`nav-link text-white ${isActive('/librarian') ? 'active' : ''} d-flex align-items-center`}>
                        <i className="bi bi-book me-2 fs-5"></i>
                        {!isCollapsed && <span>Librarian Dashboard</span>}
                    </Link>
                </li>
                <li>
                    <Link to="/transport" className={`nav-link text-white ${isActive('/transport') ? 'active' : ''} d-flex align-items-center`}>
                        <i className="bi bi-bus-front me-2 fs-5"></i>
                        {!isCollapsed && <span>Transport Dashboard</span>}
                    </Link>
                </li>
            </ul>
            <hr />
            <div className="d-flex align-items-center justify-content-between flex-shrink-0">
                <div className="dropdown">
                    <a href="#" className="d-flex align-items-center text-white text-decoration-none dropdown-toggle" id="dropdownUser1" data-bs-toggle="dropdown" aria-expanded="false">
                        <img src="https://github.com/mdo.png" alt="" width="32" height="32" className="rounded-circle me-2" />
                        {!isCollapsed && <strong>User</strong>}
                    </a>
                    <ul className="dropdown-menu dropdown-menu-dark text-small shadow" aria-labelledby="dropdownUser1">
                        <li><a className="dropdown-item" href="#">New project...</a></li>
                        <li><Link className="dropdown-item" to="/settings">Settings</Link></li>
                        <li><Link className="dropdown-item" to="/profile">Profile</Link></li>
                        <li><hr className="dropdown-divider" /></li>
                        <li><a className="dropdown-item" href="#">Sign out</a></li>
                    </ul>
                </div>
                {!isCollapsed && (
                    <button onClick={toggleTheme} className="btn btn-link text-white p-0" title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
                        <i className={`bi ${isDarkMode ? 'bi-sun-fill' : 'bi-moon-fill'} fs-5`}></i>
                    </button>
                )}
            </div>
        </div>
    );
};

export default Sidebar;
