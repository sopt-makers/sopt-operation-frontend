import { useState } from 'react';
import { useRecoilValue } from 'recoil';

import TitleSection from '@/components/common/TitleSection';
import { currentGenerationState } from '@/recoil/atom';
import { NoticeSendType } from '@/services/api/notice';
import { useGetNoticeList } from '@/services/api/notice/query';
import { ALARM_STATUS_LIST } from '@/utils/alarm';
import { alarmStatusTranslator } from '@/utils/translator';

import OfficialAlarmCard from './OfficialAlarmCard';
import OfficialAlarmCardSkeleton from './OfficialAlarmCard/skeleton';
import OfficialAlarmCreateButton from './OfficialAlarmCreateButton';
import OfficialAlarmEmpty from './OfficialAlarmEmpty';
import { StList } from './style';
import { getTargetLabel } from './utils';

function AlarmOfficial() {
  const [tab, setTab] = useState<ALARM_STATUS>('ALL');
  const currentGeneration = useRecoilValue(currentGenerationState);

  const { data, isLoading, isError, refetch } = useGetNoticeList(
    parseInt(currentGeneration),
    tab,
  );

  // @TODO: 공지 작성 모달 연결
  const handleSelectSendType = (_sendType: NoticeSendType) => {};

  const renderList = () => {
    if (isLoading) {
      return (
        <StList>
          <OfficialAlarmCardSkeleton />
          <OfficialAlarmCardSkeleton />
          <OfficialAlarmCardSkeleton />
        </StList>
      );
    }

    if (isError || !data) {
      return (
        <OfficialAlarmEmpty
          title="공식 공지를 불러오지 못했어요"
          onRetry={() => refetch()}
        />
      );
    }

    if (data.notices.length === 0) return <OfficialAlarmEmpty />;

    return (
      <StList>
        {data.notices.map((notice) => (
          <OfficialAlarmCard
            key={notice.id}
            status={notice.status}
            part={getTargetLabel(notice)}
            title={notice.title}
            content={notice.content}
            sendType={notice.sendType}
            sendAt={notice.intendedAt}
            isEdited={notice.editedAfterSend}
            targetCount={notice.targetCount}
            remind={{
              count: notice.reminderCount,
              lastSentAt: notice.lastRemindedAt ?? undefined,
            }}
          />
        ))}
      </StList>
    );
  };

  return (
    <>
      <TitleSection
        title="공식 공지"
        description="SOPT 임원진이 보내는 동아리 운영 주요 공지예요. 공식 앱의 ‘공식 공지’ 탭에 올라가요. 서비스 안내나 홍보는 일반 알림에서 보내주세요."
        tabs={{
          items: ALARM_STATUS_LIST.map((status) => ({
            value: status,
            label: alarmStatusTranslator[status],
          })),
          value: tab,
          onChange: setTab,
        }}
        totalCount={data ? `총 ${data.totalCount}개` : undefined}
      />

      {renderList()}

      <OfficialAlarmCreateButton onSelect={handleSelectSendType} />
    </>
  );
}

export default AlarmOfficial;
