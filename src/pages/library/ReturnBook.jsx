import React, { useState } from 'react';

const ReturnBook = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBook, setSelectedBook] = useState(null);
    const [fine, setFine] = useState(0);

    // Mock data for issued books
    const issuedBooks = [
        { id: 1, bookTitle: 'The Great Gatsby', studentName: 'Alice Smith', issueDate: '2023-10-01', dueDate: '2023-10-15', status: 'Issued' },
        { id: 2, bookTitle: '1984', studentName: 'Bob Jones', issueDate: '2023-09-20', dueDate: '2023-10-04', status: 'Overdue' },
        { id: 3, bookTitle: 'Pride and Prejudice', studentName: 'Diana Prince', issueDate: '2023-10-06', dueDate: '2023-10-20', status: 'Issued' },
    ];

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        // In a real app, you'd filter the list or make an API call here
    };

    const handleSelectBook = (book) => {
        setSelectedBook(book);
        // Calculate fine logic (mock)
        if (book.status === 'Overdue') {
            setFine(50); // Flat fine for overdue
        } else {
            setFine(0);
        }
    };

    const handleReturn = () => {
        alert(`Book Returned!\nTitle: ${selectedBook.bookTitle}\nFine Paid: $${fine}`);
        setSelectedBook(null);
        setFine(0);
    };

    return (
        <div className="container-fluid p-4" style={{ background: 'var(--bs-body-bg)' }}>
            <div className="row justify-content-center">
                <div className="col-md-10 col-lg-8">
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                        <div className="card-header bg-transparent border-0 pt-4 px-4">
                            <h4 className="fw-bold mb-0 text-primary">Return Book</h4>
                            <p className="text-muted">Process book returns and fines.</p>
                        </div>
                        <div className="card-body p-4">
                            {/* Search Section */}
                            <div className="mb-4">
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-end-0"><i className="bi bi-search"></i></span>
                                    <input
                                        type="text"
                                        className="form-control bg-light border-start-0"
                                        placeholder="Search by Student Name or Book Title..."
                                        value={searchTerm}
                                        onChange={handleSearch}
                                    />
                                </div>
                            </div>

                            {/* Results List */}
                            {!selectedBook ? (
                                <div className="list-group">
                                    {issuedBooks.filter(b => b.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) || b.studentName.toLowerCase().includes(searchTerm.toLowerCase())).map(book => (
                                        <button key={book.id} className="list-group-item list-group-item-action d-flex justify-content-between align-items-center p-3" onClick={() => handleSelectBook(book)}>
                                            <div>
                                                <h6 className="mb-1 fw-bold">{book.bookTitle}</h6>
                                                <small className="text-muted">Issued to: {book.studentName}</small>
                                            </div>
                                            <div className="text-end">
                                                <small className="d-block">Due: {book.dueDate}</small>
                                                <span className={`badge bg-${book.status === 'Overdue' ? 'danger' : 'success'} rounded-pill`}>{book.status}</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                /* Return Confirmation Section */
                                <div className="bg-light p-4 rounded">
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <div>
                                            <h5 className="fw-bold mb-1">{selectedBook.bookTitle}</h5>
                                            <p className="text-muted mb-0">Student: {selectedBook.studentName}</p>
                                        </div>
                                        <button className="btn btn-sm btn-outline-secondary" onClick={() => setSelectedBook(null)}>Change Selection</button>
                                    </div>
                                    <hr />
                                    <div className="row mb-3">
                                        <div className="col-6">
                                            <small className="text-muted d-block">Issue Date</small>
                                            <strong>{selectedBook.issueDate}</strong>
                                        </div>
                                        <div className="col-6">
                                            <small className="text-muted d-block">Due Date</small>
                                            <strong>{selectedBook.dueDate}</strong>
                                        </div>
                                    </div>
                                    <div className="mb-4">
                                        <label className="form-label fw-bold">Fine Amount ($)</label>
                                        <input type="number" className="form-control" value={fine} onChange={(e) => setFine(e.target.value)} />
                                        {selectedBook.status === 'Overdue' && <small className="text-danger">This book is overdue.</small>}
                                    </div>
                                    <button className="btn btn-success w-100 rounded-pill fw-bold" onClick={handleReturn}>
                                        Confirm Return
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReturnBook;
