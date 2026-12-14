import { IconDotsHorizontal } from '@sopt-mds/icons';
import { Tag } from '@sopt-mds/ui';
import { MouseEvent, useEffect, useRef, useState } from 'react';

import {
  formatDateTime,
  SEND_TYPE_LABEL,
  STATUS_LABEL,
  TARGET_PART_LABEL,
} from '@/components/alarmAdmin/alarmOfficial/utils';
import { NoticeSummary } from '@/services/api/notice';

import {
  StAside,
  StAsideMain,
  StAsideSub,
  StBar,
  StCard,
  StContent,
  StEdited,
  StInfo,
  StMenu,
  StMenuItem,
  StMeta,
  StMoreButton,
  StMoreWrapper,
  StSkeletonCard,
  StSkeletonColumn,
  StStatus,
  StTitle,
  StTitleRow,
} from './style';

interface Props {
  notice: NoticeSummary;
  onClick: () => void;
  menuItems: { label: string; onClick: () => void; danger?: boolean }[];
}

function NoticeCard({ notice, onClick, menuItems }: Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (e: globalThis.MouseEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setIsMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  const handleMoreClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsMenuOpen((prev) => !prev);
  };

  const handleMenuItemClick = (
    e: MouseEvent<HTMLButtonElement>,
    onSelect: () => void,
  ) => {
    e.stopPropagation();
    setIsMenuOpen(false);
    onSelect();
  };

  return (
    <StCard onClick={onClick}>
      <StStatus status={notice.status}>{STATUS_LABEL[notice.status]}</StStatus>

      <StInfo>
        <StTitleRow>
          <Tag variant="default" size="small" shape="pill" type="subtle">
            {getTargetLabel(notice)}
          </Tag>
          <StTitle>{notice.title}</StTitle>
        </StTitleRow>
        <StMeta>
          <span>
            {SEND_TYPE_LABEL[notice.sendType]}:{' '}
            {formatDateTime(notice.intendedAt)}
          </span>
          {notice.editedAfterSend && <StEdited>수정됨</StEdited>}
        </StMeta>
      </StInfo>

      <StContent>{notice.content}</StContent>

      <StAside>
        <StAsideMain>{getTargetCountText(notice)}</StAsideMain>
        {notice.status === 'COMPLETED' && (
          <StAsideSub>{getReminderText(notice)}</StAsideSub>
        )}
      </StAside>

      <StMoreWrapper ref={moreRef}>
        <StMoreButton
          type="button"
          aria-label="더보기"
          aria-haspopup="menu"
          aria-expanded={isMenuOpen}
          onClick={handleMoreClick}>
          <IconDotsHorizontal />
        </StMoreButton>
        {isMenuOpen && (
          <StMenu role="menu">
            {menuItems.map(({ label, onClick: onSelect, danger }) => (
              <li key={label}>
                <StMenuItem
                  type="button"
                  role="menuitem"
                  danger={danger}
                  onClick={(e) => handleMenuItemClick(e, onSelect)}>
                  {label}
                </StMenuItem>
              </li>
            ))}
          </StMenu>
        )}
      </StMoreWrapper>
    </StCard>
  );
}

export default NoticeCard;

const getTargetLabel = ({ targetType, targetPart }: NoticeSummary) => {
  if (targetType === 'CSV') return 'CSV';
  if (targetType === 'ALL') return '전체';
  return TARGET_PART_LABEL[targetPart ?? 'ALL'];
};

const getTargetCountText = ({ targetCount }: NoticeSummary) => {
  if (targetCount === null) return '대상 전체 회원';
  return `대상 ${targetCount}명`;
};

const getReminderText = ({ reminderCount, lastRemindedAt }: NoticeSummary) => {
  if (!lastRemindedAt) return `리마인드 ${reminderCount}회`;
  return `리마인드 ${reminderCount}회 / 마지막 ${formatDateTime(lastRemindedAt)}`;
};

export function NoticeCardSkeleton() {
  return (
    <StSkeletonCard aria-hidden>
      <StSkeletonColumn width={60}>
        <StBar width={56} height={14} strong />
      </StSkeletonColumn>
      <StSkeletonColumn width={330} offset={24}>
        <StBar width={295} height={16} strong />
        <StBar width={164} />
      </StSkeletonColumn>
      <StSkeletonColumn width={300} offset={32}>
        <StBar width={300} />
        <StBar width={220} />
      </StSkeletonColumn>
      <StSkeletonColumn width={200} offset={40}>
        <StBar width={200} />
      </StSkeletonColumn>
    </StSkeletonCard>
  );
}
