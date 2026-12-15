import Announcements from './Announcements';
import BatchChat from './BatchChat';
import GroundDemo from './GroundDemo';
import { useTranslation } from 'react-i18next';
function Dashboard({ titleKey, user, onLogout, children }) {
  const { t } = useTranslation();
  return (
    <div>
      <h2>{t(titleKey)}</h2>
      <p>
        {t('signedInAs')} {user.email}{' '}
        <button onClick={onLogout} style={{ padding: '6px 12px' }}>{t('signOut')}</button>
      </p>
      {children}
      <GroundDemo user={user} />
      <Announcements user={user} />
      <BatchChat />
    </div>
  );
}

export default Dashboard;
