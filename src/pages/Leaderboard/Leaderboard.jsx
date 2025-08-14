// src/pages/Leaderboard/Leaderboard.jsx
import React, { useState } from 'react';
import { Trophy, Medal, Award, Search, Filter } from 'lucide-react';
import { dashboardData } from '../../data/mockData';
import './Leaderboard.css';

const Leaderboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('All Classes');
  const [timePeriod, setTimePeriod] = useState('This Month');

  const { leaderboard } = dashboardData;
  const classes = ['All Classes', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8'];
  const periods = ['This Week', 'This Month', 'This Quarter', 'This Year'];

  const filteredLeaderboard = leaderboard.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === 'All Classes' || student.class === selectedClass;
    return matchesSearch && matchesClass;
  });

  const getPodiumIcon = (rank) => {
    switch(rank) {
      case 1: return <Trophy className="podium-icon gold" />;
      case 2: return <Medal className="podium-icon silver" />;
      case 3: return <Award className="podium-icon bronze" />;
      default: return null;
    }
  };

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-header">
        <h1>School Leaderboard</h1>
        <p>Celebrating our top performers and encouraging healthy competition</p>
      </div>

      {/* Controls */}
      <div className="leaderboard-controls">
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

        <div className="filters">
          <div className="filter-container">
            <Filter size={16} />
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="filter-select"
            >
              {classes.map(className => (
                <option key={className} value={className}>{className}</option>
              ))}
            </select>
          </div>

          <div className="filter-container">
            <select
              value={timePeriod}
              onChange={(e) => setTimePeriod(e.target.value)}
              className="filter-select"
            >
              {periods.map(period => (
                <option key={period} value={period}>{period}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Champions Podium */}
      <div className="champions-podium">
        <h2>Champions Podium</h2>
        <p>This month's top 3 achievers</p>
        
        <div className="podium-container">
          {filteredLeaderboard.slice(0, 3).map((student, index) => (
            <div key={student.id} className={`podium-position position-${index + 1}`}>
              <div className="podium-rank">#{index + 1}</div>
              <div className="podium-avatar">
                {student.name.charAt(0)}
              </div>
              <div className="podium-info">
                <h3>{student.name}</h3>
                <span className="podium-class">{student.class}</span>
                <div className="podium-points">{student.points} pts</div>
              </div>
              {getPodiumIcon(index + 1)}
            </div>
          ))}
        </div>
      </div>

      {/* Complete Rankings */}
      <div className="complete-rankings">
        <div className="rankings-header">
          <h2>Complete Rankings</h2>
          <p>All students ranked by points earned this month</p>
          <span className="last-updated">Updated: 12/08/2025</span>
        </div>

        <div className="rankings-list">
          {filteredLeaderboard.map((student, index) => (
            <div key={student.id} className={`ranking-item ${index < 3 ? 'top-three' : ''}`}>
              <div className="ranking-position">
                <span className="rank">#{index + 1}</span>
                {index < 3 && getPodiumIcon(index + 1)}
              </div>

              <div className="student-avatar-small">
                {student.name.split(' ').map(n => n.charAt(0)).join('')}
              </div>

              <div className="student-details">
                <h4>{student.name}</h4>
                <span className="student-class">{student.class}</span>
              </div>

              <div className="student-metrics">
                <div className="metric">
                  <span className="metric-value">{student.points}</span>
                  <span className="metric-label">points</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{student.accuracy}%</span>
                  <span className="metric-label">accuracy</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{student.streak}</span>
                  <span className="metric-label">day streak</span>
                </div>
              </div>

              <button className="view-btn">View</button>
            </div>
          ))}
        </div>
      </div>

      {/* Achievement Stats */}
      <div className="achievement-stats">
        <div className="stat-card">
          <Trophy className="stat-icon" />
          <div className="stat-content">
            <h4>Current Champion</h4>
            <span>Ahan Kumar</span>
            <small>830 points</small>
          </div>
        </div>
        
        <div className="stat-card">
          <Award className="stat-icon" />
          <div className="stat-content">
            <h4>Longest Streak</h4>
            <span>Ahan Kumar</span>
            <small>15 days</small>
          </div>
        </div>
        
        <div className="stat-card">
          <Medal className="stat-icon" />
          <div className="stat-content">
            <h4>Most Active</h4>
            <span>Ahan Kumar</span>
            <small>68 lessons</small>
          </div>
        </div>
        
        <div className="stat-card">
          <Trophy className="stat-icon" />
          <div className="stat-content">
            <h4>Highest Accuracy</h4>
            <span>Ahan Kumar</span>
            <small>96%</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
