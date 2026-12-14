import { ActionButton, useSnackBar } from '@sopt-mds/ui';
import { useState } from 'react';
import { useQueryClient } from 'react-query';
import { useRecoilValue } from 'recoil';

import ConfirmModal from '@/components/common/confirmModal';
import TitleSection from '@/components/common/TitleSection';
import { currentGenerationState } from '@/recoil/atom';
import { deleteNotice, NoticeSummary } from '@/services/api/notice';
import { useGetNoticeList } from '@/services/api/notice/query';
import { ALARM_STATUS_LIST } from '@/utils/alarm';
import { alarmStatusTranslator } from '@/utils/translator';

import EditNoticeModal from '../EditNoticeModal';
import NoticeCard, { NoticeCardSkeleton } from '../NoticeCard';
import RemindNoticeModal from '../RemindNoticeModal';
import ShowNoticeModal from '../ShowNoticeModal';
import { getServerErrorMessage, NOTICE_ERROR_MESSAGE } from '../utils';
import { StEmpty, StEmptyDescription, StEmptyTitle, StList } from './style';

type NoticeAction = 'show' | 'edit' | 'remind' | 'delete';

const withObjectParticle = (word: string) => {
  const lastChar = word.charCodeAt(word.length - 1);
  const isHangul = lastChar >= 0xac00 && lastChar <= 0xd7a3;
  const hasFinalConsonant = isHangul && (lastChar - 0xac00) % 28 !== 0;
  return `‘${word}’${hasFinalConsonant ? '을' : '를'}`;
};

function NoticeList() {
  const [tab, setTab] = useState<ALARM_STATUS>('ALL');
  const currentGeneration = useRecoilValue(currentGenerationState);
  const { data, isLoading, isError, refetch } = useGetNoticeList(
    parseInt(currentGeneration),
    tab,
  );

  const [selected, setSelected] = useState<{
    notice: NoticeSummary;
    action: NoticeAction | null;
  } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const queryClient = useQueryClient();
  const { show: showSnackBar } = useSnackBar();

  const handleOpenAction = (notice: NoticeSummary, action: NoticeAction) =>
    setSelected({ notice, action });
  const handleCloseAction = () =>
    setSelected((prev) => prev && { ...prev, action: null });

  const getMenuItems = (notice: NoticeSummary) => [
    ...(notice.status === 'COMPLETED'
      ? [
          {
            label: '리마인드',
            onClick: () => handleOpenAction(notice, 'remind'),
          },
        ]
      : []),
    { label: '수정', onClick: () => handleOpenAction(notice, 'edit') },
    {
      label: '삭제',
      onClick: () => handleOpenAction(notice, 'delete'),
      danger: true,
    },
  ];

  const selectedTitle = selected?.notice.title ?? '';
  const isSelectedScheduled = selected?.notice.status === 'SCHEDULED';

  const handleDeleteNotice = async () => {
    if (!selected) return;
    const { id } = selected.notice;
    setIsDeleting(true);

    try {
      await deleteNotice(id);
      queryClient.invalidateQueries('noticeList');
      showSnackBar({ variant: 'success', message: '공지를 삭제했어요' });
    } catch (error) {
      console.error(error);
      showSnackBar({
        variant: 'error',
        message:
          getServerErrorMessage(error) === NOTICE_ERROR_MESSAGE.SENDING_SOON
            ? '발송 1분 전부터는 삭제할 수 없어요. 발송 뒤에 삭제해주세요.'
            : '공지를 삭제하지 못했어요. 다시 시도해주세요.',
      });
    }
    setIsDeleting(false);
    setSelected((prev) => {
      if (prev?.action !== 'delete' || prev.notice.id !== id) return prev;
      return { ...prev, action: null };
    });
  };

  const renderList = () => {
    if (isLoading) {
      return (
        <StList>
          <NoticeCardSkeleton />
          <NoticeCardSkeleton />
          <NoticeCardSkeleton />
        </StList>
      );
    }

    if (isError || !data) {
      return (
        <StEmpty>
          <StEmptyTitle>공지 목록을 불러오지 못했어요</StEmptyTitle>
          <StEmptyDescription>
            네트워크 상태를 확인하고 다시 시도해주세요. 문제가 반복되면 SOPT
            makers 채널에 문의해주세요.
          </StEmptyDescription>
          <ActionButton
            variant="secondary"
            size="small"
            onClick={() => refetch()}>
            다시 불러오기
          </ActionButton>
        </StEmpty>
      );
    }

    if (data.notices.length === 0) {
      return (
        <StEmpty>
          <StEmptyTitle>아직 공식 공지가 없어요</StEmptyTitle>
          <StEmptyDescription>
            오른쪽 아래 ‘공지 작성하기’로 첫 공지를 보내보세요
          </StEmptyDescription>
        </StEmpty>
      );
    }

    return (
      <StList>
        {data.notices.map((notice) => (
          <NoticeCard
            key={notice.id}
            notice={notice}
            onClick={() => handleOpenAction(notice, 'show')}
            menuItems={getMenuItems(notice)}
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
        totalCount={data && `총 ${data.totalCount}개`}
      />

      {renderList()}

      {selected?.action === 'show' && (
        <ShowNoticeModal
          noticeId={selected.notice.id}
          onClose={handleCloseAction}
          onEdit={() => handleOpenAction(selected.notice, 'edit')}
          onRemind={() => handleOpenAction(selected.notice, 'remind')}
        />
      )}
      {selected?.action === 'edit' && (
        <EditNoticeModal
          noticeId={selected.notice.id}
          onClose={handleCloseAction}
        />
      )}
      {selected?.action === 'remind' && (
        <RemindNoticeModal
          notice={selected.notice}
          onClose={handleCloseAction}
        />
      )}

      <ConfirmModal
        isOpen={selected?.action === 'delete'}
        title={
          isSelectedScheduled
            ? `‘${selectedTitle}’ 예약을 삭제하시겠어요?`
            : `${withObjectParticle(selectedTitle)} 삭제하시겠어요?`
        }
        description={
          isSelectedScheduled
            ? '예약을 삭제하면 알림도 발송되지 않아요.'
            : '공식 앱에서도 공지가 사라져요. 삭제한 공지는 되돌릴 수 없어요.'
        }
        cancelText="취소"
        confirmText={isDeleting ? '삭제하는 중...' : '삭제하기'}
        variant="danger"
        isLoading={isDeleting}
        onConfirm={handleDeleteNotice}
        onClose={handleCloseAction}
      />
    </>
  );
}

export default NoticeList;
