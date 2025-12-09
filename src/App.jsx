import { useState } from 'react'
import reactLogo from './assets/react.svg'
import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import './App.css'
import AdminDashboard from './pages/dashboards/AdminDashboard'
import TeacherDashboard from './pages/dashboards/TeacherDashboard'
import StudentDashboard from './pages/dashboards/StudentDashboard'
import ParentDashboard from './pages/dashboards/ParentDashboard'
import AccountantDashboard from './pages/dashboards/AccountantDashboard'
import LibrarianDashboard from './pages/dashboards/LibrarianDashboard'
import TransportManagerDashboard from './pages/dashboards/TransportManagerDashboard'

// Student Module Imports
import StudentList from './pages/student/StudentList'
import AdmissionForm from './pages/student/AdmissionForm'
import BulkAdmission from './pages/student/BulkAdmission'
import PromoteStudents from './pages/student/PromoteStudents'
import StudentProfile from './pages/student/StudentProfile'
import CategoryHouseManagement from './pages/student/CategoryHouseManagement'

// Teacher Module Imports
import TeacherList from './pages/teacher/TeacherList'
import AddTeacher from './pages/teacher/AddTeacher'
import TeacherProfile from './pages/teacher/TeacherProfile'
import TeacherRoles from './pages/teacher/TeacherRoles'

// Attendance Module Imports
import DailyAttendance from './pages/attendance/DailyAttendance'
import ClassAttendance from './pages/attendance/ClassAttendance'
import MonthlyAttendance from './pages/attendance/MonthlyAttendance'

// Exam Module Imports
import ExamList from './pages/academics/ExamList'
import CreateExam from './pages/academics/CreateExam'
import MarksEntry from './pages/academics/MarksEntry'
import Gradebook from './pages/academics/Gradebook'
import ReportCards from './pages/academics/ReportCards'

// General Pages Module Imports
import Login from './pages/general/Login'
import Signup from './pages/general/Signup'
import ForgotPassword from './pages/general/ForgotPassword'
import Settings from './pages/general/Settings'
import NotFound from './pages/general/NotFound'
import ErrorPage from './pages/general/ErrorPage'
import UserProfile from './pages/general/UserProfile'

// Transport Module Imports
import TrackFleet from './pages/transport/TrackFleet'
import AssignRoute from './pages/transport/AssignRoute'

// Library Module Imports
import IssueBook from './pages/library/IssueBook'
import ReturnBook from './pages/library/ReturnBook'

import NoticeBoard from './pages/general/NoticeBoard'

function App() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-3 main-content" style={{ overflowY: 'auto', height: '100vh' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/admin" replace />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/parent" element={<ParentDashboard />} />
          <Route path="/accountant" element={<AccountantDashboard />} />
          <Route path="/librarian" element={<LibrarianDashboard />} />
          <Route path="/transport" element={<TransportManagerDashboard />} />

          {/* Student Module Routes */}
          <Route path="/student/list" element={<StudentList />} />
          <Route path="/student/admission" element={<AdmissionForm />} />
          <Route path="/student/bulk-admission" element={<BulkAdmission />} />
          <Route path="/student/promote" element={<PromoteStudents />} />
          <Route path="/student/profile" element={<StudentProfile />} />
          <Route path="/student/categories" element={<CategoryHouseManagement />} />

          {/* Teacher Module Routes */}
          <Route path="/teacher/list" element={<TeacherList />} />
          <Route path="/teacher/add" element={<AddTeacher />} />
          <Route path="/teacher/profile" element={<TeacherProfile />} />
          <Route path="/teacher/roles" element={<TeacherRoles />} />

          {/* Attendance Module Routes */}
          <Route path="/academics/attendance/daily" element={<DailyAttendance />} />
          <Route path="/academics/attendance/class" element={<ClassAttendance />} />
          <Route path="/academics/attendance/monthly" element={<MonthlyAttendance />} />

          {/* Exam Module Routes */}
          <Route path="/academics/exams/list" element={<ExamList />} />
          <Route path="/academics/exams/create" element={<CreateExam />} />
          <Route path="/academics/exams/marks" element={<MarksEntry />} />
          <Route path="/academics/exams/gradebook" element={<Gradebook />} />
          <Route path="/academics/exams/report-cards" element={<ReportCards />} />

          {/* Transport Module Routes */}
          <Route path="/transport/track" element={<TrackFleet />} />
          <Route path="/transport/assign" element={<AssignRoute />} />

          {/* Library Module Routes */}
          <Route path="/library/issue" element={<IssueBook />} />
          <Route path="/library/return" element={<ReturnBook />} />

          {/* General Pages Module Routes */}
          <Route path="/pages/login" element={<Login />} />
          <Route path="/pages/signup" element={<Signup />} />
          <Route path="/pages/forgot-password" element={<ForgotPassword />} />
          <Route path="/pages/notices" element={<NoticeBoard />} />
          <Route path="/pages/404" element={<NotFound />} />
          <Route path="/pages/error" element={<ErrorPage />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
