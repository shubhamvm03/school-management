// src/pages/Settings/Settings.jsx
import React, { useState } from 'react';
import { User, Bell, Database, Save, Download } from 'lucide-react';
import './Settings.css';

const Settings = () => {
  const [profile, setProfile] = useState({
    fullName: 'Admin User',
    email: 'admin@example.com',
    phone: '+1-555-0123'
  });

  const [systemSettings, setSystemSettings] = useState({
    defaultLanguage: 'English',
    timeZone: 'UTC-5 (Eastern Time)'
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    performanceReports: true,
    newSchoolAlerts: false
  });

  const handleProfileChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSystemChange = (field, value) => {
    setSystemSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (field) => {
    setNotifications(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSaveProfile = () => {
    alert('Profile updated successfully!');
  };

  const handleSaveSettings = () => {
    alert('Settings saved successfully!');
  };

  const handleExport = (type) => {
    alert(`Exporting ${type}...`);
  };

  const handleBackup = () => {
    alert('Creating backup...');
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your account preferences and system configuration</p>
      </div>

      <div className="settings-grid">
        {/* Profile Settings */}
        <div className="settings-section">
          <div className="section-header">
            <User className="section-icon" />
            <div>
              <h2>Profile Settings</h2>
              <p>Update your personal information and contact details</p>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              value={profile.fullName}
              onChange={(e) => handleProfileChange('fullName', e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={profile.email}
              onChange={(e) => handleProfileChange('email', e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              type="tel"
              id="phone"
              value={profile.phone}
              onChange={(e) => handleProfileChange('phone', e.target.value)}
              className="form-input"
            />
          </div>

          <button onClick={handleSaveProfile} className="save-btn">
            <Save size={16} />
            Update Profile
          </button>
        </div>

        {/* System Settings */}
        <div className="settings-section">
          <div className="section-header">
            <User className="section-icon" />
            <div>
              <h2>System Settings</h2>
              <p>Configure system preferences and default options</p>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="language">Default Language</label>
            <select
              id="language"
              value={systemSettings.defaultLanguage}
              onChange={(e) => handleSystemChange('defaultLanguage', e.target.value)}
              className="form-select"
            >
              <option value="English">English</option>
              <option value="Spanish">Spanish</option>
              <option value="French">French</option>
              <option value="German">German</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="timezone">Time Zone</label>
            <select
              id="timezone"
              value={systemSettings.timeZone}
              onChange={(e) => handleSystemChange('timeZone', e.target.value)}
              className="form-select"
            >
              <option value="UTC-5 (Eastern Time)">UTC-5 (Eastern Time)</option>
              <option value="UTC-6 (Central Time)">UTC-6 (Central Time)</option>
              <option value="UTC-7 (Mountain Time)">UTC-7 (Mountain Time)</option>
              <option value="UTC-8 (Pacific Time)">UTC-8 (Pacific Time)</option>
            </select>
          </div>

          <button onClick={handleSaveSettings} className="save-btn">
            <Save size={16} />
            Save Settings
          </button>
        </div>

        {/* Notification Preferences */}
        <div className="settings-section">
          <div className="section-header">
            <Bell className="section-icon" />
            <div>
              <h2>Notification Preferences</h2>
              <p>Manage how and when you receive notifications</p>
            </div>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={notifications.emailNotifications}
                onChange={() => handleNotificationChange('emailNotifications')}
                className="checkbox-input"
              />
              <span className="checkbox-text">Email Notifications</span>
              <small>Receive updates via email</small>
            </label>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={notifications.performanceReports}
                onChange={() => handleNotificationChange('performanceReports')}
                className="checkbox-input"
              />
              <span className="checkbox-text">Performance Reports</span>
              <small>Weekly performance summaries</small>
            </label>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={notifications.newSchoolAlerts}
                onChange={() => handleNotificationChange('newSchoolAlerts')}
                className="checkbox-input"
              />
              <span className="checkbox-text">New School Alerts</span>
              <small>Notifications for new school registrations</small>
            </label>
          </div>
        </div>

        {/* Data Management */}
        <div className="settings-section">
          <div className="section-header">
            <Database className="section-icon" />
            <div>
              <h2>Data Management</h2>
              <p>Export data and manage system backups</p>
            </div>
          </div>

          <div className="export-section">
            <h3>Export Data</h3>
            <div className="export-buttons">
              <button 
                onClick={() => handleExport('Student Data')} 
                className="export-btn"
              >
                <Download size={16} />
                Export Student Data
              </button>
              <button 
                onClick={() => handleExport('School Reports')} 
                className="export-btn"
              >
                <Download size={16} />
                Export School Reports
              </button>
              <button 
                onClick={() => handleExport('Analytics')} 
                className="export-btn"
              >
                <Download size={16} />
                Export Analytics
              </button>
            </div>
          </div>

          <div className="backup-section">
            <h3>Backup</h3>
            <div className="backup-info">
              <p>Last backup: March 15, 2024</p>
              <button onClick={handleBackup} className="backup-btn">
                <Database size={16} />
                Create Backup
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
