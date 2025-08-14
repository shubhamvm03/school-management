// src/pages/Students/Students.jsx
import React, { useState } from 'react';
import { Search, Filter, Eye, Star, TrendingUp } from 'lucide-react';
import { studentsData } from '../../data/mockData';
import './Students.css';

const Students = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('All Classes');
  const [visibleStudents, setVisibleStudents] = useState(12);

  const classes = ['All Classes', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8'];

  const filteredStudents = studentsData.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === 'All Classes' || student.class === selectedClass;
    return matchesSearch && matchesClass;
  });

  const handleLoadMore = () => {
    setVisibleStudents(prev => prev + 12);
  };

  return (
    <div className="students-page">
      <div className="students-header">
        <h1>All Students</h1>
        <p>Complete student directory with performance details</p>
      </div>

      {/* Search and Filter Section */}
      <div className="students-controls">
        <div className="search-container">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-container">
          <Filter size={16} />
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="class-filter"
          >
            {classes.map(className => (
              <option key={className} value={className}>{className}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Students Grid */}
      <div className="students-grid">
        {filteredStudents.slice(0, visibleStudents).map((student, index) => (
          <div key={student.id} className="student-card">
            <div className="student-header">
              <div className="student-avatar">
                {student.avatar || student.name.charAt(0)}
              </div>
              <div className="student-basic-info">
                <h3 className="student-name">{student.name}</h3>
                <span className="student-class">{student.class}</span>
              </div>
              <button className="view-profile-btn">
                <Eye size={16} />
                View
              </button>
            </div>

            <div className="student-stats">
              <div className="stat-item">
                <span className="stat-label">Accuracy</span>
                <span className="stat-value">{student.accuracy}%</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Points</span>
                <span className="stat-value">{student.points} XP</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Lessons</span>
                <span className="stat-value">{student.lessons}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Streak</span>
                <span className="stat-value">{student.streak} days</span>
              </div>
            </div>

            <div className="student-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${student.accuracy}%` }}
                ></div>
              </div>
              <span className="progress-text">{student.accuracy}% Overall Progress</span>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      {visibleStudents < filteredStudents.length && (
        <div className="load-more-container">
          <button onClick={handleLoadMore} className="load-more-btn">
            Load More Students ({filteredStudents.length - visibleStudents} remaining)
          </button>
        </div>
      )}

      {/* Statistics Summary */}
      <div className="students-summary">
        <div className="summary-card">
          <Star className="summary-icon" />
          <div className="summary-content">
            <h4>Top Scorer</h4>
            <span>Ahan Kumar - 830 pts</span>
          </div>
        </div>
        <div className="summary-card">
          <TrendingUp className="summary-icon" />
          <div className="summary-content">
            <h4>Longest Streak</h4>
            <span>Ahan Kumar - 15 days</span>
          </div>
        </div>
        <div className="summary-card">
          <Star className="summary-icon" />
          <div className="summary-content">
            <h4>Most Lessons</h4>
            <span>Ahan Kumar - 68 lessons</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Students;
