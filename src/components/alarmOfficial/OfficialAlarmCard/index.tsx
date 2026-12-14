import { IconDotsHorizontal } from '@sopt-mds/icons';
import { Tag } from '@sopt-mds/ui';
import dayjs from 'dayjs';
import { MouseEvent } from 'react';

import { NoticeSendType, NoticeStatus } from '@/services/api/notice';

import {
  StCard,
  StContent,
  StEdited,
  StInfo,
  StMeta,
  StMoreButton,
  StReadStatus,
  StRemind,
  StStatus,
  StTarget,
  StTitle,
  StTitleRow,
} from './style';

interface Props {
  status: NoticeStatus;
  part: string;
  title: string;
  content: string;
  sendType: NoticeSendType;
  sendAt: string;
  isEdited?: boolean;
  targetCount: number | null;
  remind?: {
    count: number;
    lastSentAt?: string;
  };
  onClick?: () => void;
  onMoreClick?: (e: MouseEvent<HTMLButtonElement>) => void;
}

const STATUS_LABEL: Record<NoticeStatus, string> = {
  SCHEDULED: '예약',
  COMPLETED: '발송 완료',
  FAILED: '발송 실패',
};

const SEND_TYPE_LABEL: Record<NoticeSendType, string> = {
  INSTANT: '즉시 발송',
  RESERVED: '예약 발송',
};

const formatDate = (date: string) => dayjs(date).format('YYYY.MM.DD HH:mm');

function OfficialAlarmCard(props: Props) {
  const {
    status,
    part,
    title,
    content,
    sendType,
    sendAt,
    isEdited = false,
    targetCount,
    remind,
    onClick,
    onMoreClick,
  } = props;

  const handleMoreClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onMoreClick?.(e);
  };

  return (
    <StCard onClick={onClick}>
      <StStatus status={status}>{STATUS_LABEL[status]}</StStatus>

      <StInfo>
        <StTitleRow>
          <Tag variant="default" size="small" shape="pill" type="subtle">
            {part}
          </Tag>
          <StTitle>{title}</StTitle>
        </StTitleRow>
        <StMeta>
          <span>
            {SEND_TYPE_LABEL[sendType]}: {formatDate(sendAt)}
          </span>
          {isEdited && <StEdited>수정됨</StEdited>}
        </StMeta>
      </StInfo>

      <StContent>{content}</StContent>

      <StReadStatus>
        <StTarget>
          {targetCount === null ? '대상 전체 회원' : `대상 ${targetCount}명`}
        </StTarget>
        {status === 'COMPLETED' && remind && (
          <StRemind>
            리마인드 {remind.count}회
            {remind.lastSentAt && ` / 마지막 ${formatDate(remind.lastSentAt)}`}
          </StRemind>
        )}
      </StReadStatus>

      <StMoreButton type="button" aria-label="더보기" onClick={handleMoreClick}>
        <IconDotsHorizontal />
      </StMoreButton>
    </StCard>
  );
}

export default OfficialAlarmCard;
