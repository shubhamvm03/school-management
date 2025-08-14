// src/pages/Dashboard/Dashboard.jsx
import React from 'react';
import StatsCard from '../../components/common/StatsCard/StatsCard';
import { Users, BookOpen, TrendingUp, Award } from 'lucide-react';
import { dashboardData } from '../../data/mockData';
import './Dashboard.css';

const Dashboard = () => {
  const { stats, leaderboard, performanceData, classDistribution } = dashboardData;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back, School Admin! Here's your school's overview.</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <StatsCard
          title="Total Students"
          value={stats.totalStudents}
          change="+12% from last month"
          icon={<Users size={24} />}
          color="#4facfe"
        />
        <StatsCard
          title="Total Classes"
          value={stats.totalClasses}
          change="+8% from last month"
          icon={<BookOpen size={24} />}
          color="#43e97b"
        />
        <StatsCard
          title="Avg. Performance"
          value={`${stats.avgPerformance}%`}
          change="+5% from last month"
          icon={<TrendingUp size={24} />}
          color="#fa709a"
        />
        <StatsCard
          title="Top Performer"
          value={`${stats.topPerformer.points} pts`}
          change={stats.topPerformer.name}
          icon={<Award size={24} />}
          color="#feb47b"
        />
      </div>

      {/* Charts and Tables Row */}
      <div className="dashboard-row">
        {/* Class Distribution Chart */}
        <div className="chart-card">
          <h3>Class-wise Student Enrollment</h3>
          <p>Student distribution across different grades</p>
          <div className="bar-chart">
            {classDistribution.map((item, index) => (
              <div key={index} className="bar-item">
                <div 
                  className="bar" 
                  style={{ 
                    height: `${(item.students / Math.max(...classDistribution.map(d => d.students))) * 100}%` 
                  }}
                ></div>
                <span className="bar-label">{item.class}</span>
                <span className="bar-value">{item.students}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Distribution */}
        <div className="performance-card">
          <h3>Performance Distribution</h3>
          <p>Overall accuracy breakdown across all students</p>
          <div className="performance-items">
            {performanceData.map((item, index) => (
              <div key={index} className="performance-item">
                <div className="performance-indicator" style={{ backgroundColor: item.color }}></div>
                <span className="performance-label">{item.label}</span>
                <span className="performance-value">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Leaderboard Preview */}
      <div className="leaderboard-preview">
        <h3>School Leaderboard - Top 10 Champions</h3>
        <p>Our highest performing students this month with points and achievements</p>
        
        <div className="leaderboard-grid">
          {leaderboard.slice(0, 10).map((student, index) => (
            <div key={student.id} className="leaderboard-item">
              <div className="rank">#{index + 1}</div>
              <div className="student-avatar">{student.name.charAt(0)}</div>
              <div className="student-info">
                <h4>{student.name}</h4>
                <span className="class">{student.class}</span>
                <div className="stats">
                  <span className="points">{student.points} pts</span>
                  <span className="accuracy">{student.accuracy}% Accuracy</span>
                  <span className="streak">{student.streak} day streak</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
