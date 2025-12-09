import React, { useState, useEffect } from 'react';

const IssueBook = () => {
    // Mock Database
    const mockStudents = [
        { id: 'S001', name: 'Alice Smith', class: '10-A', roll: 12, photo: 'https://github.com/mdo.png', currentIssues: 1 },
        { id: 'S002', name: 'Bob Jones', class: '11-B', roll: 5, photo: 'https://github.com/mdo.png', currentIssues: 0 },
        { id: 'S003', name: 'Charlie Brown', class: '9-C', roll: 22, photo: 'https://github.com/mdo.png', currentIssues: 2 },
    ];

    const mockBooks = [
        { id: 'B001', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '978-0743273565', available: true, cover: 'https://placehold.co/100x150?text=Gatsby' },
        { id: 'B002', title: '1984', author: 'George Orwell', isbn: '978-0451524935', available: false, cover: 'https://placehold.co/100x150?text=1984' },
        { id: 'B003', title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '978-0061120084', available: true, cover: 'https://placehold.co/100x150?text=Mockingbird' },
        { id: 'B004', title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '978-1503290563', available: true, cover: 'https://placehold.co/100x150?text=Pride' },
    ];

    // State
    const [studentSearch, setStudentSearch] = useState('');
    const [bookSearch, setBookSearch] = useState('');
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [selectedBook, setSelectedBook] = useState(null);
    const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
    const [dueDate, setDueDate] = useState('');
    const [notes, setNotes] = useState('');
    const [showStudentList, setShowStudentList] = useState(false);
    const [showBookList, setShowBookList] = useState(false);

    // Auto-calculate Due Date (14 days default)
    useEffect(() => {
        const date = new Date(issueDate);
        date.setDate(date.getDate() + 14);
        setDueDate(date.toISOString().split('T')[0]);
    }, [issueDate]);

    const handleStudentSelect = (student) => {
        setSelectedStudent(student);
        setStudentSearch(student.name);
        setShowStudentList(false);
    };

    const handleBookSelect = (book) => {
        if (!book.available) {
            alert("This book is currently unavailable.");
            return;
        }
        setSelectedBook(book);
        setBookSearch(book.title);
        setShowBookList(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedStudent || !selectedBook) {
            alert("Please select both a student and a book.");
            return;
        }
        alert(`Success! Book Issued.\n\nStudent: ${selectedStudent.name}\nBook: ${selectedBook.title}\nDue: ${dueDate}`);
        // Reset form
        setSelectedStudent(null);
        setSelectedBook(null);
        setStudentSearch('');
        setBookSearch('');
        setNotes('');
    };

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="row g-4">
                {/* Left Column: Issue Form */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
                            <div className="d-flex align-items-center">
                                <div className="rounded-circle bg-primary bg-opacity-10 p-3 me-3">
                                    <i className="bi bi-journal-plus text-primary fs-4"></i>
                                </div>
                                <div>
                                    <h4 className="fw-bold mb-1 text-primary">Issue New Book</h4>
                                    <p className="text-muted mb-0">Search for a student and a book to create a new loan record.</p>
                                </div>
                            </div>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                {/* Student Search */}
                                <div className="mb-4 position-relative">
                                    <label className="form-label fw-bold text-uppercase small text-muted">Find Student</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-end-0"><i className="bi bi-person-search"></i></span>
                                        <input
                                            type="text"
                                            className="form-control bg-light border-start-0"
                                            placeholder="Search by Name or ID..."
                                            value={studentSearch}
                                            onChange={(e) => { setStudentSearch(e.target.value); setShowStudentList(true); }}
                                            onFocus={() => setShowStudentList(true)}
                                        />
                                    </div>
                                    {showStudentList && studentSearch && !selectedStudent && (
                                        <div className="list-group position-absolute w-100 shadow-sm" style={{ zIndex: 1000, top: '100%' }}>
                                            {mockStudents.filter(s => s.name.toLowerCase().includes(studentSearch.toLowerCase())).map(s => (
                                                <button key={s.id} type="button" className="list-group-item list-group-item-action" onClick={() => handleStudentSelect(s)}>
                                                    <div className="d-flex align-items-center">
                                                        <img src={s.photo} alt="" width="30" height="30" className="rounded-circle me-2" />
                                                        <div>
                                                            <strong>{s.name}</strong> <small className="text-muted">({s.class})</small>
                                                        </div>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Book Search */}
                                <div className="mb-4 position-relative">
                                    <label className="form-label fw-bold text-uppercase small text-muted">Find Book</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-end-0"><i className="bi bi-book"></i></span>
                                        <input
                                            type="text"
                                            className="form-control bg-light border-start-0"
                                            placeholder="Search by Title, Author or ISBN..."
                                            value={bookSearch}
                                            onChange={(e) => { setBookSearch(e.target.value); setShowBookList(true); }}
                                            onFocus={() => setShowBookList(true)}
                                        />
                                    </div>
                                    {showBookList && bookSearch && !selectedBook && (
                                        <div className="list-group position-absolute w-100 shadow-sm" style={{ zIndex: 1000, top: '100%' }}>
                                            {mockBooks.filter(b => b.title.toLowerCase().includes(bookSearch.toLowerCase())).map(b => (
                                                <button key={b.id} type="button" className={`list-group-item list-group-item-action ${!b.available ? 'disabled bg-light' : ''}`} onClick={() => handleBookSelect(b)}>
                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <div>
                                                            <strong>{b.title}</strong> <br />
                                                            <small className="text-muted">{b.author}</small>
                                                        </div>
                                                        {!b.available && <span className="badge bg-danger">Unavailable</span>}
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Dates */}
                                <div className="row g-3 mb-4">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold text-uppercase small text-muted">Issue Date</label>
                                        <input type="date" className="form-control" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} required />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold text-uppercase small text-muted">Due Date</label>
                                        <input type="date" className="form-control" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required />
                                    </div>
                                </div>

                                {/* Notes */}
                                <div className="mb-4">
                                    <label className="form-label fw-bold text-uppercase small text-muted">Remarks / Notes</label>
                                    <textarea className="form-control" rows="2" placeholder="Any specific condition notes..." value={notes} onChange={(e) => setNotes(e.target.value)}></textarea>
                                </div>

                                {/* Actions */}
                                <div className="d-flex gap-2">
                                    <button type="submit" className="btn btn-primary rounded-pill px-5 py-2 fw-bold shadow-sm" disabled={!selectedStudent || !selectedBook}>
                                        <i className="bi bi-check-lg me-2"></i> Confirm Issue
                                    </button>
                                    <button type="button" className="btn btn-light rounded-pill px-4 py-2 fw-bold" onClick={() => { setSelectedStudent(null); setSelectedBook(null); setStudentSearch(''); setBookSearch(''); }}>
                                        Reset
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Right Column: Summary Preview */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm h-100 bg-light" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0 text-secondary">Transaction Summary</h5>
                        </div>
                        <div className="card-body p-4">
                            {/* Selected Student Card */}
                            <div className="card border-0 shadow-sm mb-3">
                                <div className="card-body">
                                    <h6 className="text-uppercase text-muted small fw-bold mb-3">Student Details</h6>
                                    {selectedStudent ? (
                                        <div className="d-flex align-items-center">
                                            <img src={selectedStudent.photo} alt="Student" className="rounded-circle me-3" width="50" height="50" />
                                            <div>
                                                <h6 className="fw-bold mb-0">{selectedStudent.name}</h6>
                                                <small className="text-muted d-block">Class: {selectedStudent.class} | Roll: {selectedStudent.roll}</small>
                                                <span className={`badge mt-1 ${selectedStudent.currentIssues > 2 ? 'bg-warning' : 'bg-success bg-opacity-10 text-success'}`}>
                                                    {selectedStudent.currentIssues} Books currently issued
                                                </span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center py-3 text-muted border rounded border-dashed">
                                            <i className="bi bi-person fs-1 d-block mb-2 opacity-25"></i>
                                            <small>No student selected</small>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Selected Book Card */}
                            <div className="card border-0 shadow-sm mb-3">
                                <div className="card-body">
                                    <h6 className="text-uppercase text-muted small fw-bold mb-3">Book Details</h6>
                                    {selectedBook ? (
                                        <div className="d-flex">
                                            <img src={selectedBook.cover} alt="Book Cover" className="rounded me-3" width="60" height="90" style={{ objectFit: 'cover' }} />
                                            <div>
                                                <h6 className="fw-bold mb-1">{selectedBook.title}</h6>
                                                <small className="text-muted d-block mb-1">{selectedBook.author}</small>
                                                <small className="text-muted d-block" style={{ fontSize: '0.8rem' }}>ISBN: {selectedBook.isbn}</small>
                                                <span className="badge bg-success mt-2">Available</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center py-3 text-muted border rounded border-dashed">
                                            <i className="bi bi-book fs-1 d-block mb-2 opacity-25"></i>
                                            <small>No book selected</small>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Timeline Preview */}
                            {selectedStudent && selectedBook && (
                                <div className="alert alert-info border-0 d-flex align-items-center" role="alert">
                                    <i className="bi bi-info-circle-fill fs-4 me-3"></i>
                                    <div>
                                        <small className="d-block fw-bold">Loan Duration: 14 Days</small>
                                        <small>Return by {new Date(dueDate).toLocaleDateString()}</small>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IssueBook;
