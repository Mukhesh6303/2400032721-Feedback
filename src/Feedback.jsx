import React, { useState } from 'react';

const Feedback = () => {
  const subjects = ['AIML', 'OOP', 'Frontend', 'DBMS', 'DAV', 'OS', 'P&S'];
  const feedbackOptions = ['Excellent', 'Good', 'Average'];

  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [facultyName, setFacultyName] = useState('');
  const [subject, setSubject] = useState('');
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log({
      studentName,
      studentId,
      facultyName,
      subject,
      feedback,
    });
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', textAlign: 'center', padding: '20px' }}>
      <h1>Student Feedback Form</h1>

      {!submitted ? (
        <form onSubmit={handleSubmit} style={{
          display: 'inline-block',
          textAlign: 'left',
          padding: '20px',
          border: '1px solid #ccc',
          borderRadius: '10px',
          backgroundColor: '#f9f9f9',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)'
        }}>
          <div style={{ marginBottom: '15px' }}>
            <label>Student Name:</label><br />
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              required
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>Student ID:</label><br />
            <input
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              required
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>Faculty Name:</label><br />
            <input
              type="text"
              value={facultyName}
              onChange={(e) => setFacultyName(e.target.value)}
              required
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>Select Subject:</label><br />
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            >
              <option value="">-- Select Subject --</option>
              {subjects.map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>Feedback:</label><br />
            <select
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            >
              <option value="">-- Select Feedback --</option>
              {feedbackOptions.map((fb) => (
                <option key={fb} value={fb}>{fb}</option>
              ))}
            </select>
          </div>

          <button type="submit" style={{
            padding: '10px 20px',
            borderRadius: '5px',
            border: 'none',
            backgroundColor: '#1E90FF',
            color: 'white',
            cursor: 'pointer'
          }}>Submit Feedback</button>
        </form>
      ) : (
        <div style={{
          display: 'inline-block',
          textAlign: 'left',
          padding: '20px',
          border: '1px solid #ccc',
          borderRadius: '10px',
          backgroundColor: '#f9f9f9',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)'
        }}>
          <h2>Thank you for your feedback!</h2>
          <p><strong>Student Name:</strong> {studentName}</p>
          <p><strong>Student ID:</strong> {studentId}</p>
          <p><strong>Faculty Name:</strong> {facultyName}</p>
          <p><strong>Subject:</strong> {subject}</p>
          <p><strong>Feedback:</strong> {feedback}</p>
        </div>
      )}
    </div>
  );
};

export default Feedback;
