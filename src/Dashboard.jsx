import { useState } from 'react';
import Announcements from './Announcements';
import GroundDemo from './GroundDemo';
import { useTranslation } from 'react-i18next';

function Dashboard({ titleKey, user, onLogout, children, adminInquiries }) {
  const { t } = useTranslation();
  const [adminTab, setAdminTab] = useState('dashboard');
  const hasAdminTabs = Boolean(adminInquiries);
  const showingInquiries = hasAdminTabs && adminTab === 'inquiries';

  return (
    <div>
      <h2>{t(titleKey)}</h2>
      <p>
        {t('signedInAs')} {user.email}{' '}
        <button onClick={onLogout} style={{ padding: '6px 12px' }}>{t('signOut')}</button>
      </p>
      {hasAdminTabs && <div className="admin-dashboard-tabs" role="tablist" aria-label={t('adminDashboardTabs')}>
        <button id="admin-dashboard-tab" type="button" role="tab" aria-selected={adminTab === 'dashboard'} aria-controls="admin-dashboard-panel" onClick={() => setAdminTab('dashboard')}>{t('dashboardTab')}</button>
        <button id="admin-inquiries-tab" type="button" role="tab" aria-selected={adminTab === 'inquiries'} aria-controls="admin-dashboard-panel" onClick={() => setAdminTab('inquiries')}>{t('inquiries')}</button>
      </div>}
      {hasAdminTabs
        ? <div className="admin-dashboard-panel" id="admin-dashboard-panel" role="tabpanel" aria-labelledby={adminTab === 'inquiries' ? 'admin-inquiries-tab' : 'admin-dashboard-tab'}>{adminTab === 'inquiries' ? adminInquiries : children}</div>
        : children}
      {!showingInquiries && <GroundDemo user={user} />}
      {!showingInquiries && <Announcements user={user} />}
    </div>
  );
}

export default Dashboard;
