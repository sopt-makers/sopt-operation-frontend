import { isAxiosError } from 'axios';
import dayjs from 'dayjs';

import {
  NoticeSendType,
  NoticeStatus,
  NoticeSummary,
  NoticeTargetPart,
} from '@/services/api/notice';

export const STATUS_LABEL: Record<NoticeStatus, string> = {
  SCHEDULED: '예약',
  COMPLETED: '발송 완료',
  FAILED: '발송 실패',
};

export const SEND_TYPE_LABEL: Record<NoticeSendType, string> = {
  INSTANT: '즉시 발송',
  RESERVED: '예약 발송',
};

export const TARGET_PART_LABEL: Record<NoticeTargetPart, string> = {
  ALL: '전체',
  PLAN: '기획',
  DESIGN: '디자인',
  WEB: '웹',
  ANDROID: '안드로이드',
  iOS: 'iOS',
  SERVER: '서버',
  UNDEFINED: '없음',
};

export const getTargetText = ({
  targetType,
  targetPart,
}: Pick<NoticeSummary, 'targetType' | 'targetPart'>) => {
  switch (targetType) {
    case 'ACTIVE':
      return `활동 회원, ${TARGET_PART_LABEL[targetPart ?? 'ALL']} 파트`;
    case 'CSV':
      return 'CSV 첨부 회원';
    case 'ALL':
      return '전체 회원';
  }
};

export const getTargetDescription = (
  notice: Pick<NoticeSummary, 'targetType' | 'targetPart' | 'targetCount'>,
) => {
  const countText =
    notice.targetCount !== null ? ` (${notice.targetCount}명)` : '';
  return `${getTargetText(notice)}${countText}`;
};

export const getReminderDescription = ({
  reminderCount,
  lastRemindedAt,
}: Pick<NoticeSummary, 'reminderCount' | 'lastRemindedAt'>) =>
  lastRemindedAt
    ? `${reminderCount}회 (마지막 ${formatDateTime(lastRemindedAt)})`
    : `${reminderCount}회`;

export const NOTICE_ERROR_MESSAGE = {
  ALREADY_SENT: '예약 시각이 지난 공지는 발송 일시를 바꿀 수 없습니다.',
  SENDING_SOON:
    '발송 1분 전부터는 수정하거나 삭제할 수 없습니다. 발송 뒤에 수정해 주세요.',
} as const;

export const formatDateTime = (date: string) =>
  dayjs(date).format('YYYY.MM.DD HH:mm');

export const getServerErrorMessage = (error: unknown) =>
  isAxiosError<{ message?: string }>(error)
    ? error.response?.data?.message
    : undefined;

export const DEEP_LINK_OPTIONS = [
  { label: '홈', value: 'home' },
  { label: '홈-알림리스트', value: 'home/notification' },
  { label: '홈-마이페이지', value: 'home/mypage' },
  { label: '홈-출석', value: 'home/attendance' },
  { label: '홈-솝탬프(전체미션)', value: 'home/soptamp' },
  { label: '홈-솝탬프(전체랭킹)', value: 'home/soptamp/entire-ranking' },
  { label: '홈-콕찌르기', value: 'home/poke' },
  { label: '홈-솝레터', value: 'home/fortune' },
];
