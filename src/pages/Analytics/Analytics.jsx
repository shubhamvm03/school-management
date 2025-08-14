// src/pages/Analytics/Analytics.jsx
import React from 'react';
import { TrendingUp, Clock, Users, BookOpen, BarChart3 } from 'lucide-react';
import { analyticsData } from '../../data/mockData';
import StatsCard from '../../components/common/StatsCard/StatsCard';
import './Analytics.css';

const Analytics = () => {
  const { 
    totalLearningHours, 
    lessonsCompleted, 
    avgSessionTime, 
    activeStudents,
    engagementTrends,
    skillPerformance 
  } = analyticsData;

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <h1>Analytics & Reports</h1>
        <p>Comprehensive insights into student performance and engagement</p>
      </div>

      {/* Key Metrics */}
      <div className="analytics-stats">
        <StatsCard
          title="Total Learning Hours"
          value={totalLearningHours.toLocaleString()}
          change="+12% from last month"
          icon={<Clock size={24} />}
          color="#4facfe"
        />
        <StatsCard
          title="Lessons Completed"
          value={lessonsCompleted.toLocaleString()}
          change="+18% from last month"
          icon={<BookOpen size={24} />}
          color="#43e97b"
        />
        <StatsCard
          title="Average Session Time"
          value={`${avgSessionTime} min`}
          change="+8% from last month"
          icon={<BarChart3 size={24} />}
          color="#fa709a"
        />
        <StatsCard
          title="Active Students"
          value={activeStudents.toLocaleString()}
          change="+5% from last month"
          icon={<Users size={24} />}
          color="#feb47b"
        />
      </div>

      {/* Charts Row */}
      <div className="analytics-charts">
        {/* Performance Distribution */}
        <div className="chart-container">
          <h3>Student Performance Distribution</h3>
          <p>Overall accuracy breakdown across all students</p>
          
          <div className="pie-chart-container">
            <div className="pie-chart">
              <div className="pie-slice excellent"></div>
              <div className="pie-slice good"></div>
              <div className="pie-slice needs-improvement"></div>
            </div>
            <div className="pie-legend">
              <div className="legend-item">
                <span className="legend-color excellent"></span>
                <span>Excellent (85-100%)</span>
              </div>
              <div className="legend-item">
                <span className="legend-color good"></span>
                <span>Good (70-84%)</span>
              </div>
              <div className="legend-item">
                <span className="legend-color needs-improvement"></span>
                <span>Needs Improvement (&lt;70%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Engagement Trends */}
        <div className="chart-container">
          <h3>Student Engagement Trends</h3>
          <p>Monthly engagement patterns and learning time</p>
          
          <div className="line-chart">
            <div className="chart-area">
              {engagementTrends.map((point, index) => (
                <div key={index} className="chart-point" style={{
                  left: `${(index / (engagementTrends.length - 1)) * 100}%`,
                  bottom: `${(point.hours / 600) * 100}%`
                }}>
                  <div className="point-value">{point.hours}</div>
                  <div className="point-label">{point.month}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Skill Performance */}
      <div className="skill-performance-section">
        <h3>Average Performance by Skill Area</h3>
        <p>Individual skill performance metrics and improvements</p>
        
        <div className="skills-grid">
          {skillPerformance.map((skill, index) => (
            <div key={index} className="skill-card">
              <div className="skill-header">
                <h4>{skill.skill}</h4>
                <span className={`improvement ${skill.improvement > 0 ? 'positive' : 'negative'}`}>
                  {skill.improvement > 0 ? '+' : ''}{skill.improvement}%
                </span>
              </div>
              
              <div className="skill-score">{skill.score}%</div>
              
              <div className="skill-bar">
                <div 
                  className="skill-progress" 
                  style={{ width: `${skill.score}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Month-over-Month Improvement */}
        <div className="improvement-summary">
          <h4>Month-over-Month Improvement</h4>
          <div className="improvement-grid">
            {skillPerformance.map((skill, index) => (
              <div key={index} className="improvement-item">
                <span className="skill-name">{skill.skill}</span>
                <span className={`improvement-value ${skill.improvement > 0 ? 'positive' : 'negative'}`}>
                  {skill.improvement > 0 ? '+' : ''}{skill.improvement}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
