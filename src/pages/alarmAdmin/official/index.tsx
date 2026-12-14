import AlarmOfficial from '@/components/alarmOfficial';
import { useUnauthorizedStatus } from '@/hooks/useUnauthorizedStatus';

function AlarmOfficialPage() {
  useUnauthorizedStatus('MAKERS');

  return <AlarmOfficial />;
}

export default AlarmOfficialPage;
