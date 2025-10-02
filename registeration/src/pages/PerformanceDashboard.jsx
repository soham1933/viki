import React from 'react';
import '../styles/dashboard.css';
import StudentsManagement from './StudentsManagement';

export default function PerformanceDashboard() {
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-icon">
            <svg width="24" height="19" viewBox="0 0 24 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.0001 1.375C11.7153 1.375 11.434 1.42422 11.1668 1.51914L1.30552 5.08047C0.971537 5.20352 0.750053 5.51992 0.750053 5.875C0.750053 6.23008 0.971537 6.54648 1.30552 6.66953L3.34107 7.4043C2.76451 8.31133 2.43755 9.38359 2.43755 10.5121V11.5C2.43755 12.4984 2.05787 13.5285 1.65357 14.3406C1.42505 14.7977 1.1649 15.2477 0.862553 15.6625C0.750053 15.8137 0.718412 16.0105 0.781693 16.1898C0.844975 16.3691 0.992631 16.5027 1.17544 16.5484L3.42544 17.1109C3.5731 17.1496 3.7313 17.1215 3.86138 17.0406C3.99146 16.9598 4.08287 16.8262 4.11099 16.675C4.41333 15.1703 4.26216 13.8203 4.03716 12.8535C3.92466 12.3543 3.77349 11.8445 3.56255 11.377V10.5121C3.56255 9.45039 3.92115 8.44844 4.54341 7.64687C4.99693 7.10195 5.58404 6.6625 6.2731 6.3918L11.7926 4.22266C12.0809 4.11016 12.4079 4.25078 12.5204 4.53906C12.6329 4.82734 12.4922 5.1543 12.204 5.2668L6.68443 7.43594C6.24849 7.6082 5.86529 7.87187 5.5524 8.19531L11.1633 10.2203C11.4305 10.3152 11.7118 10.3645 11.9965 10.3645C12.2813 10.3645 12.5626 10.3152 12.8297 10.2203L22.6946 6.66953C23.0286 6.55 23.2501 6.23008 23.2501 5.875C23.2501 5.51992 23.0286 5.20352 22.6946 5.08047L12.8333 1.51914C12.5661 1.42422 12.2848 1.375 12.0001 1.375ZM5.25005 14.5938C5.25005 15.8348 8.27349 17.125 12.0001 17.125C15.7266 17.125 18.7501 15.8348 18.7501 14.5938L18.2122 9.48203L13.2129 11.2891C12.8227 11.4297 12.4114 11.5 12.0001 11.5C11.5887 11.5 11.1739 11.4297 10.7872 11.2891L5.78794 9.48203L5.25005 14.5938Z" fill="white"/>
            </svg>
          </div>
          <div className="logo-text">
            <h1 className="logo-title">EduReview</h1>
            <p className="logo-subtitle">Performance Platform</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <a href="#" className="nav-item nav-item-active">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2C2 1.44687 1.55313 1 1 1C0.446875 1 0 1.44687 0 2V12.5C0 13.8813 1.11875 15 2.5 15H15C15.5531 15 16 14.5531 16 14C16 13.4469 15.5531 13 15 13H2.5C2.225 13 2 12.775 2 12.5V2ZM14.7063 4.70625C15.0969 4.31563 15.0969 3.68125 14.7063 3.29063C14.3156 2.9 13.6812 2.9 13.2906 3.29063L10 6.58437L8.20625 4.79063C7.81563 4.4 7.18125 4.4 6.79063 4.79063L3.29063 8.29062C2.9 8.68125 2.9 9.31563 3.29063 9.70625C3.68125 10.0969 4.31563 10.0969 4.70625 9.70625L7.5 6.91563L9.29375 8.70938C9.68437 9.1 10.3188 9.1 10.7094 8.70938L14.7094 4.70937L14.7063 4.70625Z" fill="#92400E"/>
            </svg>
            <span>Dashboard</span>
          </a>
          <a href="/StudentsManagement" className="nav-item">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6.125 0.5C6.9538 0.5 7.74866 0.82924 8.33471 1.41529C8.92076 2.00134 9.25 2.7962 9.25 3.625C9.25 4.4538 8.92076 5.24866 8.33471 5.83471C7.74866 6.42076 6.9538 6.75 6.125 6.75C5.2962 6.75 4.50134 6.42076 3.91529 5.83471C3.32924 5.24866 3 4.4538 3 3.625C3 2.7962 3.32924 2.00134 3.91529 1.41529C4.50134 0.82924 5.2962 0.5 6.125 0.5ZM20.5 0.5C21.3288 0.5 22.1237 0.82924 22.7097 1.41529C23.2958 2.00134 23.625 2.7962 23.625 3.625C23.625 4.4538 23.2958 5.24866 22.7097 5.83471C22.1237 6.42076 21.3288 6.75 20.5 6.75C19.6712 6.75 18.8763 6.42076 18.2903 5.83471C17.7042 5.24866 17.375 4.4538 17.375 3.625C17.375 2.7962 17.7042 2.00134 18.2903 1.41529C18.8763 0.82924 19.6712 0.5 20.5 0.5Z" fill="#2563EB"/>
            </svg>
            <span>Students</span>
          </a>
          <a href="#" className="nav-item">
            <span>Teachers</span>
          </a>
          <a href="#" className="nav-item">
            <span>Reviews</span>
          </a>
          <a href="#" className="nav-item">
            <span>WhatsApp Integration</span>
          </a>
          <a href="#" className="nav-item">
            <span>Reports</span>
          </a>
          <a href="#" className="nav-item">
            <span>Settings</span>
          </a>
        </nav>

        <div className="sidebar-footer">
          <img src="https://api.builder.io/api/v1/image/assets/TEMP/355e4e5759329ad3c5e4b1b73b594d95d2a0acbf?width=96" alt="John Smith" className="user-avatar" />
          <div className="user-info">
            <p className="user-name">John Smith</p>
            <p className="user-role">Administrator</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="page-header">
          <div className="header-content">
            <div className="header-title-section">
              <h1 className="page-title">Performance Dashboard</h1>
              <p className="page-subtitle">Monitor student progress and manage reviews</p>
            </div>
            <div className="header-actions">
              <button className="notification-btn">
                <svg width="19" height="21" viewBox="0 0 19 21" fill="none">
                  <path d="M9.32811 0.5C8.6367 0.5 8.07811 1.05859 8.07811 1.75V2.5C5.22655 3.07812 3.07811 5.60156 3.07811 8.625V9.35938C3.07811 11.1953 2.40233 12.9688 1.18358 14.3438L0.894516 14.668C0.566391 15.0352 0.488266 15.5625 0.687485 16.0117C0.886703 16.4609 1.33592 16.75 1.82811 16.75H16.8281C17.3203 16.75 17.7656 16.4609 17.9687 16.0117C18.1719 15.5625 18.0898 15.0352 17.7617 14.668L17.4726 14.3438C16.2539 12.9688 15.5781 11.1992 15.5781 9.35938V8.625C15.5781 5.60156 13.4297 3.07812 10.5781 2.5V1.75C10.5781 1.05859 10.0195 0.5 9.32811 0.5Z" fill="#9CA3AF"/>
                </svg>
                <span className="notification-badge"></span>
              </button>
              <button className="btn-primary">
                <svg width="15" height="16" viewBox="0 0 15 16" fill="none">
                  <path d="M8.07812 2.5C8.07812 1.94687 7.63125 1.5 7.07812 1.5C6.525 1.5 6.07812 1.94687 6.07812 2.5V7H1.57812C1.025 7 0.578125 7.44688 0.578125 8C0.578125 8.55312 1.025 9 1.57812 9H6.07812V13.5C6.07812 14.0531 6.525 14.5 7.07812 14.5C7.63125 14.5 8.07812 14.0531 8.07812 13.5V9H12.5781C13.1313 9 13.5781 8.55312 13.5781 8C13.5781 7.44688 13.1313 7 12.5781 7H8.07812V2.5Z" fill="white"/>
                </svg>
                <span>New Review</span>
              </button>
            </div>
          </div>
        </header>

        {/* Stats Cards */}
        {/* <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon stat-icon-blue">
                <svg width="26" height="21" viewBox="0 0 26 21" fill="none">
                  <path d="M6.125 0.5C6.9538 0.5 7.74866 0.82924 8.33471 1.41529C8.92076 2.00134 9.25 2.7962 9.25 3.625C9.25 4.4538 8.92076 5.24866 8.33471 5.83471C7.74866 6.42076 6.9538 6.75 6.125 6.75C5.2962 6.75 4.50134 6.42076 3.91529 5.83471C3.32924 5.24866 3 4.4538 3 3.625C3 2.7962 3.32924 2.00134 3.91529 1.41529C4.50134 0.82924 5.2962 0.5 6.125 0.5Z" fill="#2563EB"/>
                </svg>
              </div>
              <span className="stat-change stat-change-positive">+5.2%</span>
            </div>
            <h3 className="stat-value">1,247</h3>
            <p className="stat-label">Total Students</p>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon stat-icon-yellow">
                <svg width="24" height="21" viewBox="0 0 24 21" fill="none">
                  <path d="M13.1289 1.20312C12.9219 0.773438 12.4844 0.5 12.0039 0.5C11.5234 0.5 11.0899 0.773438 10.8789 1.20312L8.3672 6.37109L2.75782 7.19922C2.28907 7.26953 1.89845 7.59766 1.75391 8.04688C1.60938 8.49609 1.72657 8.99219 2.06251 9.32422L6.13282 13.3516L5.17188 19.043C5.09376 19.5117 5.28907 19.9883 5.67579 20.2656C6.06251 20.543 6.57423 20.5781 6.9961 20.3555L12.0078 17.6797L17.0195 20.3555C17.4414 20.5781 17.9531 20.5469 18.3399 20.2656C18.7266 19.9844 18.9219 19.5117 18.8438 19.043L17.8789 13.3516L21.9492 9.32422C22.2852 8.99219 22.4063 8.49609 22.2578 8.04688C22.1094 7.59766 21.7227 7.26953 21.2539 7.19922L15.6406 6.37109L13.1289 1.20312Z" fill="#B45309"/>
                </svg>
              </div>
              <span className="stat-change stat-change-positive">+12.8%</span>
            </div>
            <h3 className="stat-value">847</h3>
            <p className="stat-label">Reviews Completed</p>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon stat-icon-green">
                <svg width="18" height="21" viewBox="0 0 18 21" fill="none">
                  <path d="M15.1289 4.29297C13.4922 2.65234 11.3125 1.75 8.99609 1.75C4.21484 1.75 0.324219 5.64062 0.324219 10.4219C0.324219 11.9492 0.722656 13.4414 1.48047 14.7578L0.25 19.25L4.84766 18.043C6.11328 18.7344 7.53906 19.0977 8.99219 19.0977H8.99609C13.7734 19.0977 17.75 15.207 17.75 10.4258C17.75 8.10938 16.7656 5.93359 15.1289 4.29297Z" fill="#16A34A"/>
                </svg>
              </div>
              <span className="stat-change stat-change-positive">+28.4%</span>
            </div>
            <h3 className="stat-value">2,341</h3>
            <p className="stat-label">WhatsApp Messages</p>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon stat-icon-purple">
                <svg width="20" height="21" viewBox="0 0 20 21" fill="none">
                  <path d="M2.5 3C2.5 2.30859 1.94141 1.75 1.25 1.75C0.558594 1.75 0 2.30859 0 3V16.125C0 17.8516 1.39844 19.25 3.125 19.25H18.75C19.4414 19.25 20 18.6914 20 18C20 17.3086 19.4414 16.75 18.75 16.75H3.125C2.78125 16.75 2.5 16.4688 2.5 16.125V3Z" fill="#9333EA"/>
                </svg>
              </div>
              <span className="stat-change stat-change-positive">+8.7%</span>
            </div>
            <h3 className="stat-value">87.5%</h3>
            <p className="stat-label">Average Performance</p>
          </div>
        </section> */}

        {/* Content Grid */}
        {/* <div className="content-grid">
         
          <section className="card reviews-card">
            <div className="card-header">
              <h2 className="card-title">Recent Reviews</h2>
              <button className="btn-text">View All</button>
            </div>
            <div className="reviews-list">
              <div className="review-item">
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/355e4e5759329ad3c5e4b1b73b594d95d2a0acbf?width=96" alt="Emma Wilson" className="review-avatar" />
                <div className="review-info">
                  <h4 className="review-name">Emma Wilson</h4>
                  <p className="review-details">Grade 10 - Mathematics</p>
                </div>
                <div className="review-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="19" height="16" viewBox="0 0 19 16" fill="none">
                        <path d="M10.5907 0.5625C10.425 0.21875 10.075 0 9.69066 0C9.30628 0 8.9594 0.21875 8.79066 0.5625L6.78128 4.69688L2.29378 5.35938C1.91878 5.41563 1.60628 5.67812 1.49066 6.0375C1.37503 6.39687 1.46878 6.79375 1.73753 7.05937L4.99378 10.2812L4.22503 14.8344C4.16253 15.2094 4.31878 15.5906 4.62816 15.8125C4.93753 16.0344 5.34691 16.0625 5.68441 15.8844L9.69378 13.7437L13.7032 15.8844C14.0407 16.0625 14.45 16.0375 14.7594 15.8125C15.0688 15.5875 15.225 15.2094 15.1625 14.8344L14.3907 10.2812L17.6469 7.05937C17.9157 6.79375 18.0125 6.39687 17.8938 6.0375C17.775 5.67812 17.4657 5.41563 17.0907 5.35938L12.6 4.69688L10.5907 0.5625Z" fill="#F59E0B"/>
                      </svg>
                    ))}
                  </div>
                  <span className="rating-value">5.0</span>
                </div>
                <button className="btn-icon">
                  <svg width="18" height="21" viewBox="0 0 18 21" fill="none">
                    <path d="M15.0352 4.29297C13.3984 2.65234 11.2188 1.75 8.90234 1.75C4.12109 1.75 0.230469 5.64062 0.230469 10.4219C0.230469 11.9492 0.628906 13.4414 1.38672 14.7578L0.15625 19.25L4.75391 18.043C6.01953 18.7344 7.44531 19.0977 8.89844 19.0977H8.90234C13.6797 19.0977 17.6562 15.207 17.6562 10.4258C17.6562 8.10938 16.6719 5.93359 15.0352 4.29297Z" fill="#B45309"/>
                  </svg>
                </button>
              </div>

              <div className="review-item">
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/d3be2e456c5879852dabb279d143d60df4eb2850?width=96" alt="Michael Chen" className="review-avatar" />
                <div className="review-info">
                  <h4 className="review-name">Michael Chen</h4>
                  <p className="review-details">Grade 11 - Physics</p>
                </div>
                <div className="review-rating">
                  <div className="stars">
                    {[...Array(4)].map((_, i) => (
                      <svg key={i} width="19" height="16" viewBox="0 0 19 16" fill="none">
                        <path d="M10.5907 0.5625C10.425 0.21875 10.075 0 9.69066 0C9.30628 0 8.9594 0.21875 8.79066 0.5625L6.78128 4.69688L2.29378 5.35938C1.91878 5.41563 1.60628 5.67812 1.49066 6.0375C1.37503 6.39687 1.46878 6.79375 1.73753 7.05937L4.99378 10.2812L4.22503 14.8344C4.16253 15.2094 4.31878 15.5906 4.62816 15.8125C4.93753 16.0344 5.34691 16.0625 5.68441 15.8844L9.69378 13.7437L13.7032 15.8844C14.0407 16.0625 14.45 16.0375 14.7594 15.8125C15.0688 15.5875 15.225 15.2094 15.1625 14.8344L14.3907 10.2812L17.6469 7.05937C17.9157 6.79375 18.0125 6.39687 17.8938 6.0375C17.775 5.67812 17.4657 5.41563 17.0907 5.35938L12.6 4.69688L10.5907 0.5625Z" fill="#F59E0B"/>
                      </svg>
                    ))}
                    <svg width="19" height="16" viewBox="0 0 19 16" fill="none">
                      <path d="M9.68436 0C9.97186 0 10.2344 0.1625 10.3594 0.421875L12.5031 4.8375L17.2906 5.54375C17.5719 5.58437 17.8062 5.78125 17.8937 6.05312C17.9812 6.325 17.9094 6.61875 17.7094 6.81875L14.2375 10.2625L15.0562 15.125C15.1031 15.4062 14.9875 15.6906 14.7562 15.8594C14.525 16.0281 14.2156 16.0469 13.9656 15.9125L9.68436 13.625L5.40624 15.9094C5.15311 16.0438 4.84686 16.025 4.61561 15.8562C4.38436 15.6875 4.26561 15.4031 4.31249 15.1219L5.13124 10.2594L1.65936 6.81875C1.45624 6.61875 1.38749 6.32188 1.47499 6.05312C1.56249 5.78437 1.79686 5.5875 2.07811 5.54375L6.86561 4.8375L9.00936 0.421875C9.13749 0.1625 9.39686 0 9.68436 0Z" fill="#F59E0B"/>
                    </svg>
                  </div>
                  <span className="rating-value">4.2</span>
                </div>
                <button className="btn-icon">
                  <svg width="18" height="21" viewBox="0 0 18 21" fill="none">
                    <path d="M15.0352 4.29297C13.3984 2.65234 11.2188 1.75 8.90234 1.75C4.12109 1.75 0.230469 5.64062 0.230469 10.4219C0.230469 11.9492 0.628906 13.4414 1.38672 14.7578L0.15625 19.25L4.75391 18.043C6.01953 18.7344 7.44531 19.0977 8.89844 19.0977H8.90234C13.6797 19.0977 17.6562 15.207 17.6562 10.4258C17.6562 8.10938 16.6719 5.93359 15.0352 4.29297Z" fill="#B45309"/>
                  </svg>
                </button>
              </div>

              <div className="review-item">
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/6567fa192413fa8cd88e6b35434c5243569284e8?width=96" alt="Sarah Johnson" className="review-avatar" />
                <div className="review-info">
                  <h4 className="review-name">Sarah Johnson</h4>
                  <p className="review-details">Grade 9 - English</p>
                </div>
                <div className="review-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="19" height="16" viewBox="0 0 19 16" fill="none">
                        <path d="M10.5907 0.5625C10.425 0.21875 10.075 0 9.69066 0C9.30628 0 8.9594 0.21875 8.79066 0.5625L6.78128 4.69688L2.29378 5.35938C1.91878 5.41563 1.60628 5.67812 1.49066 6.0375C1.37503 6.39687 1.46878 6.79375 1.73753 7.05937L4.99378 10.2812L4.22503 14.8344C4.16253 15.2094 4.31878 15.5906 4.62816 15.8125C4.93753 16.0344 5.34691 16.0625 5.68441 15.8844L9.69378 13.7437L13.7032 15.8844C14.0407 16.0625 14.45 16.0375 14.7594 15.8125C15.0688 15.5875 15.225 15.2094 15.1625 14.8344L14.3907 10.2812L17.6469 7.05937C17.9157 6.79375 18.0125 6.39687 17.8938 6.0375C17.775 5.67812 17.4657 5.41563 17.0907 5.35938L12.6 4.69688L10.5907 0.5625Z" fill="#F59E0B"/>
                      </svg>
                    ))}
                  </div>
                  <span className="rating-value">4.8</span>
                </div>
                <button className="btn-icon">
                  <svg width="18" height="21" viewBox="0 0 18 21" fill="none">
                    <path d="M15.0352 4.29297C13.3984 2.65234 11.2188 1.75 8.90234 1.75C4.12109 1.75 0.230469 5.64062 0.230469 10.4219C0.230469 11.9492 0.628906 13.4414 1.38672 14.7578L0.15625 19.25L4.75391 18.043C6.01953 18.7344 7.44531 19.0977 8.89844 19.0977H8.90234C13.6797 19.0977 17.6562 15.207 17.6562 10.4258C17.6562 8.10938 16.6719 5.93359 15.0352 4.29297Z" fill="#B45309"/>
                  </svg>
                </button>
              </div>
            </div>
          </section> */}

          {/* WhatsApp Integration */}
          {/* <section className="card whatsapp-card">
            <div className="card-header">
              <h2 className="card-title">WhatsApp Integration</h2>
            </div>
            <div className="whatsapp-content">
              <div className="whatsapp-status">
                <svg width="19" height="21" viewBox="0 0 19 21" fill="none">
                  <path d="M15.5352 4.29297C13.8984 2.65234 11.7188 1.75 9.40234 1.75C4.62109 1.75 0.730469 5.64062 0.730469 10.4219C0.730469 11.9492 1.12891 13.4414 1.88672 14.7578L0.65625 19.25L5.25391 18.043C6.51953 18.7344 7.94531 19.0977 9.39844 19.0977H9.40234C14.1797 19.0977 18.1562 15.207 18.1562 10.4258C18.1562 8.10938 17.1719 5.93359 15.5352 4.29297Z" fill="#16A34A"/>
                </svg>
                <div className="status-text">
                  <h4 className="status-title">Connected</h4>
                  <p className="status-subtitle">Ready to send</p>
                </div>
                <span className="status-indicator"></span>
              </div>

              <div className="whatsapp-actions">
                <button className="btn-primary btn-full">
                  <svg width="17" height="16" viewBox="0 0 17 16" fill="none">
                    <path d="M15.9563 0.174997C16.2719 0.393747 16.4375 0.771872 16.3781 1.15L14.3781 14.15C14.3313 14.4531 14.1469 14.7187 13.8781 14.8687C13.6094 15.0187 13.2875 15.0375 13.0031 14.9187L9.26565 13.3656L7.12502 15.6812C6.8469 15.9844 6.4094 16.0844 6.02502 15.9344C5.64065 15.7844 5.39065 15.4125 5.39065 15V12.3875C5.39065 12.2625 5.43752 12.1437 5.5219 12.0531L10.7594 6.3375C10.9406 6.14062 10.9344 5.8375 10.7469 5.65C10.5594 5.4625 10.2563 5.45 10.0594 5.62812L3.70315 11.275L0.94377 9.89375C0.61252 9.72812 0.40002 9.39687 0.390645 9.02812C0.38127 8.65937 0.57502 8.31562 0.89377 8.13125L14.8938 0.131247C15.2281 -0.0593776 15.6406 -0.0406276 15.9563 0.174997Z" fill="white"/>
                  </svg>
                  <span>Send Review Notifications</span>
                </button>
                <button className="btn-secondary btn-full">
                  <svg width="15" height="16" viewBox="0 0 15 16" fill="none">
                    <path d="M3.28125 1V2H1.78125C0.953125 2 0.28125 2.67188 0.28125 3.5V5H14.2812V3.5C14.2812 2.67188 13.6094 2 12.7812 2H11.2812V1C11.2812 0.446875 10.8344 0 10.2812 0C9.72812 0 9.28125 0.446875 9.28125 1V2H5.28125V1C5.28125 0.446875 4.83437 0 4.28125 0C3.72813 0 3.28125 0.446875 3.28125 1ZM14.2812 6H0.28125V14.5C0.28125 15.3281 0.953125 16 1.78125 16H12.7812C13.6094 16 14.2812 15.3281 14.2812 14.5V6Z" fill="#374151"/>
                  </svg>
                  <span>Schedule Messages</span>
                </button>
                <button className="btn-secondary btn-full">
                  <svg width="15" height="16" viewBox="0 0 15 16" fill="none">
                    <path d="M5.0625 2.5C5.0625 1.67188 5.73438 1 6.5625 1H7.5625C8.39062 1 9.0625 1.67188 9.0625 2.5V13.5C9.0625 14.3281 8.39062 15 7.5625 15H6.5625C5.73438 15 5.0625 14.3281 5.0625 13.5V2.5Z" fill="#374151"/>
                  </svg>
                  <span>Message Analytics</span>
                </button>
              </div>

              <div className="whatsapp-stats">
                <h3 className="stats-title">Quick Stats</h3>
                <div className="stats-list">
                  <div className="stats-item">
                    <span className="stats-label">Messages Today</span>
                    <span className="stats-value">127</span>
                  </div>
                  <div className="stats-item">
                    <span className="stats-label">Delivery Rate</span>
                    <span className="stats-value stats-value-success">98.5%</span>
                  </div>
                  <div className="stats-item">
                    <span className="stats-label">Response Rate</span>
                    <span className="stats-value stats-value-warning">84.2%</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div> */}

        {/* Performance Overview */}
        {/* <section className="card performance-overview">
          <div className="card-header">
            <h2 className="card-title">Performance Overview</h2>
          </div>
          <div className="performance-grid">
            <div className="performance-item">
              <div className="performance-icon performance-icon-blue">
                <svg width="28" height="24" viewBox="0 0 28 24" fill="none">
                  <path d="M19 0H8.5C7.25781 0 6.24531 1.02188 6.29219 2.25938C6.30156 2.50781 6.31094 2.75625 6.325 3H1.375C0.751562 3 0.25 3.50156 0.25 4.125C0.25 8.46562 1.82031 11.4844 3.92969 13.5328C6.00625 15.5531 8.5375 16.5703 10.4031 17.0859C11.5 17.3906 12.25 18.3047 12.25 19.2234C12.25 20.2031 11.4531 21 10.4734 21H9.25C8.42031 21 7.75 21.6703 7.75 22.5C7.75 23.3297 8.42031 24 9.25 24H18.25C19.0797 24 19.75 23.3297 19.75 22.5C19.75 21.6703 19.0797 21 18.25 21H17.0266C16.0469 21 15.25 20.2031 15.25 19.2234C15.25 18.3047 15.9953 17.3859 17.0969 17.0859C18.9672 16.5703 21.4984 15.5531 23.575 13.5328C25.6797 11.4844 27.25 8.46562 27.25 4.125C27.25 3.50156 26.7484 3 26.125 3H21.175C21.1891 2.75625 21.1984 2.5125 21.2078 2.25938C21.2547 1.02188 20.2422 0 19 0Z" fill="#2563EB"/>
                </svg>
              </div>
              <h4 className="performance-label">Excellence</h4>
              <p className="performance-value">42</p>
              <p className="performance-sublabel">Students</p>
            </div>

            <div className="performance-item">
              <div className="performance-icon performance-icon-green">
                <svg width="25" height="24" viewBox="0 0 25 24" fill="none">
                  <path d="M14.9406 1.54217C16.1594 1.78592 16.9516 2.97186 16.7078 4.19061L16.6 4.72498C16.3516 5.97655 15.8922 7.16717 15.25 8.24998H22C23.2422 8.24998 24.25 9.2578 24.25 10.5C24.25 11.3672 23.7578 12.1219 23.0359 12.4969C23.5469 12.9094 23.875 13.5422 23.875 14.25C23.875 15.3469 23.0875 16.2609 22.0516 16.4578C22.2578 16.8 22.375 17.1984 22.375 17.625C22.375 18.6234 21.7234 19.4719 20.8234 19.7625C20.8562 19.9172 20.875 20.0812 20.875 20.25C20.875 21.4922 19.8672 22.5 18.625 22.5H14.0547C13.1641 22.5 12.2969 22.2375 11.5562 21.7453L9.75156 20.5406C8.5 19.7062 7.75 18.3 7.75 16.7953V15V12.75V11.5828C7.75 10.214 8.37344 8.92498 9.4375 8.06717L9.78437 7.79061C11.0266 6.79686 11.875 5.39998 12.1844 3.84373L12.2922 3.30936C12.5359 2.09061 13.7219 1.29842 14.9406 1.54217Z" fill="#16A34A"/>
                </svg>
              </div>
              <h4 className="performance-label">Good</h4>
              <p className="performance-value">186</p>
              <p className="performance-sublabel">Students</p>
            </div>

            <div className="performance-item">
              <div className="performance-icon performance-icon-yellow">
                <svg width="25" height="24" viewBox="0 0 25 24" fill="none">
                  <path d="M3.75 3C3.75 2.17031 3.07969 1.5 2.25 1.5C1.42031 1.5 0.75 2.17031 0.75 3V18.75C0.75 20.8219 2.42812 22.5 4.5 22.5H23.25C24.0797 22.5 24.75 21.8297 24.75 21C24.75 20.1703 24.0797 19.5 23.25 19.5H4.5C4.0875 19.5 3.75 19.1625 3.75 18.75V3Z" fill="#B45309"/>
                </svg>
              </div>
              <h4 className="performance-label">Improving</h4>
              <p className="performance-value">73</p>
              <p className="performance-sublabel">Students</p>
            </div>

            <div className="performance-item">
              <div className="performance-icon performance-icon-red">
                <svg width="25" height="24" viewBox="0 0 25 24" fill="none">
                  <path d="M12.25 1.5C12.9156 1.5 13.5297 1.85156 13.8672 2.42812L23.9922 19.6781C24.3344 20.2594 24.3344 20.9766 24.0015 21.5578C23.6687 22.1391 23.0453 22.5 22.375 22.5H2.12498C1.45467 22.5 0.831229 22.1391 0.498416 21.5578C0.165604 20.9766 0.170291 20.2547 0.507791 19.6781L10.6328 2.42812C10.9703 1.85156 11.5844 1.5 12.25 1.5Z" fill="#DC2626"/>
                </svg>
              </div>
              <h4 className="performance-label">Needs Support</h4>
              <p className="performance-value">21</p>
              <p className="performance-sublabel">Students</p>
            </div>
          </div>
        </section> */}
      </main>
    </div>
  );
}
