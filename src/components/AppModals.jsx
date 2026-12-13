import { Modal } from './Modal';
import { UserPanel } from './UserPanel';
import { IntroModal } from './modals/IntroModal';
import { NotificationsModal } from './modals/NotificationsModal';
import { PointLogModal } from './modals/PointLogModal';
import { SosModal } from './modals/SosModal';

export function AppModals({ modal, u, api, onClose, logout, notify, onOpenFriends, remind, setRemind }) {
  if (!modal) return null;
  if (modal !== 'sos' && modal !== 'intro' && !u) return null;
  return <Modal close={onClose} wide={modal === 'user'} back={modal === 'user'}>
    {modal === 'user' ? <UserPanel u={u} api={api} close={onClose} logout={logout} notify={notify} />
      : modal === 'sos' ? <SosModal />
        : modal === 'intro' ? <IntroModal />
          : modal === 'log' ? <PointLogModal log={u.log} />
            : <NotificationsModal u={u} remind={remind} setRemind={setRemind} onOpenFriends={onOpenFriends} />}
  </Modal>;
}
