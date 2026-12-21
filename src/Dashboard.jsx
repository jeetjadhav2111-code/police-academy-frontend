import { Children, Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import GroundDemo from './GroundDemo';
import { useTranslation } from 'react-i18next';
import adminBanner from './assets/police/police-academy-hero-placeholder.svg';
import teacherBanner from './assets/police/gallery-leadership.svg';
import studentBanner from './assets/police/gallery-service.svg';

function Dashboard({ titleKey, user, onLogout, children, adminInquiries }) {
  const { t } = useTranslation();
  const [adminTab, setAdminTab] = useState('dashboard');
  const hasAdminTabs = Boolean(adminInquiries);
  const showingInquiries = hasAdminTabs && adminTab === 'inquiries';
  const role = user.roles.includes('ROLE_ADMIN')
    ? 'admin'
    : user.roles.includes('ROLE_TEACHER') ? 'teacher' : 'student';
  const bannerImage = role === 'admin' ? adminBanner : role === 'teacher' ? teacherBanner : studentBanner;
  const dashboardItems = Children.toArray(children).flatMap((child) => (
    child.type === Fragment ? Children.toArray(child.props.children) : [child]
  ));

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <div className="dashboard-brand">
          <span className="dashboard-brand-mark" aria-hidden="true">CA</span>
          <span className="dashboard-brand-name">{t('siteTitleSuffix')}</span>
        </div>

        <nav className="dashboard-side-menu" aria-label={t('dashboardNavigation')}>
          {hasAdminTabs ? (
            <div className="dashboard-admin-tabs" role="tablist" aria-label={t('adminDashboardTabs')}>
              <button
                id="admin-dashboard-tab"
                className="dashboard-menu-item"
                type="button"
                role="tab"
                aria-selected={adminTab === 'dashboard'}
                aria-controls="admin-dashboard-panel"
                onClick={() => setAdminTab('dashboard')}
              >
                <span className="dashboard-menu-index" aria-hidden="true">01</span>
                {t('dashboardTab')}
              </button>
              <button
                id="admin-inquiries-tab"
                className="dashboard-menu-item"
                type="button"
                role="tab"
                aria-selected={adminTab === 'inquiries'}
                aria-controls="admin-dashboard-panel"
                onClick={() => setAdminTab('inquiries')}
              >
                <span className="dashboard-menu-index" aria-hidden="true">02</span>
                {t('inquiries')}
              </button>
            </div>
          ) : (
            <Link className="dashboard-menu-item is-current" to={`/${role}`} aria-current="page">
              <span className="dashboard-menu-index" aria-hidden="true">01</span>
              {t(titleKey)}
            </Link>
          )}
          <Link className="dashboard-menu-item" to="/announcements">
            <span className="dashboard-menu-index" aria-hidden="true">03</span>
            {t('announcements')}
          </Link>
          <Link className="dashboard-menu-item" to="/chat">
            <span className="dashboard-menu-index" aria-hidden="true">04</span>
            {t('groupChat')}
          </Link>
        </nav>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <p className="dashboard-account">
            <span className="dashboard-account-label">{t('signedInAs')}</span>
            <strong>{user.email}</strong>
          </p>
          <button className="dashboard-sign-out" type="button" onClick={onLogout}>{t('signOut')}</button>
        </header>

        <section className="dashboard-welcome" style={{ '--dashboard-banner-image': `url("${bannerImage}")` }} aria-labelledby="dashboard-welcome-title">
          <div className="dashboard-welcome-copy">
            <p className="dashboard-welcome-eyebrow">{t('dashboardWelcome')}</p>
            <h1 id="dashboard-welcome-title">{t(titleKey)}</h1>
            <p>{t('dashboardWelcomeSubtitle')}</p>
          </div>
          <span className="dashboard-welcome-rule" aria-hidden="true" />
        </section>

        <div
          className="dashboard-panel"
          id={hasAdminTabs ? 'admin-dashboard-panel' : 'dashboard-content'}
          role={hasAdminTabs ? 'tabpanel' : undefined}
          aria-labelledby={hasAdminTabs ? (showingInquiries ? 'admin-inquiries-tab' : 'admin-dashboard-tab') : undefined}
        >
          <div className={`dashboard-card-grid${showingInquiries ? ' is-inquiries-view' : ''}`}>
            {showingInquiries ? (
              <section className="dashboard-card dashboard-inquiries-card">{adminInquiries}</section>
            ) : (
              <>
                {dashboardItems.map((item, index) => (
                  <section className="dashboard-card" key={item.key || `dashboard-item-${index}`}>
                    {item}
                  </section>
                ))}
                <section className="dashboard-card"><GroundDemo user={user} /></section>
                <Link className="dashboard-announcements-card" to="/announcements">
                  <span className="dashboard-announcements-icon" aria-hidden="true">✦</span>
                  <span className="dashboard-announcements-copy">
                    <strong>{t('announcements')}</strong>
                    <small>{t('announcementsDashboardHint')}</small>
                  </span>
                  <span className="dashboard-announcements-arrow" aria-hidden="true">→</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
