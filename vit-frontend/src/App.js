import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:8080/api/results';
const SUBJECTS = ['Computer Networks', 'Database Management Systems', 'Operating Systems', 'Software Engineering'];

function App() {
    const [activeTab, setActiveTab] = useState('add');
    const [results, setResults] = useState([]);
    const [searchReg, setSearchReg] = useState('');
    const [searchResult, setSearchResult] = useState(null);
    const [formData, setFormData] = useState({
        registrationNumber: '', studentName: '', semester: '',
        subjects: SUBJECTS.map(name => ({ subjectName: name, mseMarks: '', eseMarks: '' }))
    });

    useEffect(() => { fetchResults(); }, []);

    const fetchResults = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setResults(data);
        } catch (error) { console.error('Error:', error); }
    };

    const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubjectChange = (index, field, value) => {
        const newSubjects = [...formData.subjects];
        newSubjects[index][field] = value;
        setFormData({ ...formData, subjects: newSubjects });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = { ...formData, subjects: formData.subjects.map(s => ({ ...s, mseMarks: parseFloat(s.mseMarks) || 0, eseMarks: parseFloat(s.eseMarks) || 0 })) };
            await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            alert('Result added!');
            setFormData({ registrationNumber: '', studentName: '', semester: '', subjects: SUBJECTS.map(name => ({ subjectName: name, mseMarks: '', eseMarks: '' })) });
            fetchResults();
        } catch (error) { alert('Error adding result'); }
    };

    const handleSearch = async () => {
        try {
            const response = await fetch(`${API_URL}/${searchReg}`);
            if (!response.ok) throw new Error('Not found');
            const data = await response.json();
            setSearchResult(data);
        } catch (error) { alert('Student not found'); setSearchResult(null); }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete?')) {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            fetchResults();
        }
    };

    return (
        <div className="container">
            <header className="header"><h1>🎓 VIT Result Management</h1><p>Semester Result Portal</p></header>
            <div className="tabs">
                <button className={`tab-btn ${activeTab === 'add' ? 'active' : ''}`} onClick={() => setActiveTab('add')}>Add Result</button>
                <button className={`tab-btn ${activeTab === 'view' ? 'active' : ''}`} onClick={() => setActiveTab('view')}>View All</button>
                <button className={`tab-btn ${activeTab === 'search' ? 'active' : ''}`} onClick={() => setActiveTab('search')}>Search</button>
            </div>

            {activeTab === 'add' && (
                <div className="form-container">
                    <h2>Add Student Result</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group"><label>Registration Number</label><input type="text" name="registrationNumber" value={formData.registrationNumber} onChange={handleInputChange} required /></div>
                        <div className="form-group"><label>Student Name</label><input type="text" name="studentName" value={formData.studentName} onChange={handleInputChange} required /></div>
                        <div className="form-group"><label>Semester</label><input type="text" name="semester" value={formData.semester} onChange={handleInputChange} required /></div>
                        <h3 className="section-title">Subject Marks</h3>
                        {formData.subjects.map((subject, index) => (
                            <div className="subject-card" key={index}>
                                <h4>{subject.subjectName}</h4>
                                <div className="marks-row">
                                    <div className="form-group"><label>MSE (30%)</label><input type="number" min="0" max="30" value={subject.mseMarks} onChange={(e) => handleSubjectChange(index, 'mseMarks', e.target.value)} required /></div>
                                    <div className="form-group"><label>ESE (70%)</label><input type="number" min="0" max="70" value={subject.eseMarks} onChange={(e) => handleSubjectChange(index, 'eseMarks', e.target.value)} required /></div>
                                </div>
                            </div>
                        ))}
                        <button type="submit" className="btn">Submit Result</button>
                    </form>
                </div>
            )}

            {activeTab === 'view' && (
                <div className="form-container">
                    <h2>All Student Results</h2>
                    <table className="results-table">
                        <thead><tr><th>Reg No</th><th>Name</th><th>Semester</th><th>SGPA</th><th>%</th><th>Grade</th><th>Action</th></tr></thead>
                        <tbody>{results.map(r => (
                            <tr key={r.id}><td>{r.registrationNumber}</td><td>{r.studentName}</td><td>{r.semester}</td><td>{r.sgpa?.toFixed(2)}</td><td>{r.percentage?.toFixed(2)}%</td><td><span className={`grade grade-${r.overallGrade}`}>{r.overallGrade}</span></td><td><button className="btn-small" onClick={() => handleDelete(r.id)}>Delete</button></td></tr>
                        ))}</tbody>
                    </table>
                </div>
            )}

            {activeTab === 'search' && (
                <div className="form-container">
                    <h2>Search Result</h2>
                    <div className="search-box"><input type="text" placeholder="Enter Reg Number" value={searchReg} onChange={(e) => setSearchReg(e.target.value)} /><button className="btn" onClick={handleSearch}>Search</button></div>
                    {searchResult && (
                        <div className="result-card">
                            <div className="result-header"><div><h2>{searchResult.studentName}</h2><p>Reg: {searchResult.registrationNumber} | Sem: {searchResult.semester}</p></div><div className="sgpa-box"><span className="value">{searchResult.sgpa?.toFixed(2)}</span><span>SGPA</span></div></div>
                            <table className="results-table">
                                <thead><tr><th>Subject</th><th>MSE</th><th>ESE</th><th>Total</th><th>Grade</th></tr></thead>
                                <tbody>{searchResult.subjects?.map((s, i) => (<tr key={i}><td>{s.subjectName}</td><td>{s.mseMarks}</td><td>{s.eseMarks}</td><td>{s.totalMarks}</td><td><span className={`grade grade-${s.grade}`}>{s.grade}</span></td></tr>))}</tbody>
                            </table>
                            <p className="summary">Percentage: <strong>{searchResult.percentage?.toFixed(2)}%</strong> | Grade: <span className={`grade grade-${searchResult.overallGrade}`}>{searchResult.overallGrade}</span></p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default App;
