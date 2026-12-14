import { Global } from '@emotion/react';
import { IconXClose } from '@sopt-mds/icons';
import { ActionButton, Tag } from '@sopt-mds/ui';

import {
  pageScrollLockCSS,
  StCloseButton,
  StInfoLabel,
  StInfoRow,
  StInfoValue,
  StMessage,
  StModal,
  StModalBody,
  StModalFooter,
  StModalHeader,
  StModalTitle,
} from '@/components/alarmAdmin/alarmOfficial/style';
import {
  DEEP_LINK_OPTIONS,
  formatDateTime,
  getReminderDescription,
  getTargetDescription,
  SEND_TYPE_LABEL,
  STATUS_LABEL,
} from '@/components/alarmAdmin/alarmOfficial/utils';
import Modal from '@/components/common/modal';
import { NoticeDetail } from '@/services/api/notice';
import { useGetNoticeDetail } from '@/services/api/notice/query';

import { StImages, StMeta, StMetaDate, StUpdatedAt } from './style';

interface Props {
  noticeId: number;
  onClose: () => void;
  onEdit: () => void;
  onRemind: () => void;
}

const getLinkText = ({ linkType, link }: NoticeDetail) => {
  switch (linkType) {
    case 'WEB':
      return `웹사이트: ${link}`;
    case 'APP': {
      const label = DEEP_LINK_OPTIONS.find(
        ({ value }) => value === link,
      )?.label;
      return `앱 내 화면: ${label ?? link}`;
    }
    default:
      return '첨부 안 함';
  }
};

const getAuthorText = ({
  createdBy,
  createdAt,
  updatedBy,
  updatedAt,
}: NoticeDetail) => {
  const created = `${createdBy?.name ?? '알 수 없음'} (${formatDateTime(createdAt)})`;
  if (updatedAt === createdAt) return created;
  return `${created} / 마지막 수정: ${updatedBy?.name ?? '알 수 없음'} (${formatDateTime(updatedAt)})`;
};

function ShowNoticeModal({ noticeId, onClose, onEdit, onRemind }: Props) {
  const { data: notice, isLoading, isError } = useGetNoticeDetail(noticeId);

  const canRemind = notice?.status === 'COMPLETED';

  const renderContent = () => {
    if (isLoading) return <StMessage>공지를 불러오는 중이에요</StMessage>;
    if (isError || !notice) {
      return (
        <StMessage>공지를 불러오지 못했어요. 다시 시도해주세요.</StMessage>
      );
    }

    const images = [...notice.images].sort(
      (a, b) => a.displayOrder - b.displayOrder,
    );

    return (
      <>
        <StMeta>
          <StMetaDate>
            {SEND_TYPE_LABEL[notice.sendType]}:{' '}
            {formatDateTime(notice.intendedAt)}
          </StMetaDate>
          {notice.editedAfterSend && (
            <>
              <Tag variant="default" size="small" shape="rect" type="subtle">
                수정됨
              </Tag>
              <StUpdatedAt>{formatDateTime(notice.updatedAt)}</StUpdatedAt>
            </>
          )}
        </StMeta>

        <StInfoRow>
          <StInfoLabel>발송 대상</StInfoLabel>
          <StInfoValue>{getTargetDescription(notice)}</StInfoValue>
        </StInfoRow>
        {canRemind && (
          <StInfoRow>
            <StInfoLabel>리마인드</StInfoLabel>
            <StInfoValue>{getReminderDescription(notice)}</StInfoValue>
          </StInfoRow>
        )}
        <StInfoRow>
          <StInfoLabel>작성</StInfoLabel>
          <StInfoValue>{getAuthorText(notice)}</StInfoValue>
        </StInfoRow>
        <StInfoRow>
          <StInfoLabel>공지 제목</StInfoLabel>
          <StInfoValue>{notice.title}</StInfoValue>
        </StInfoRow>
        <StInfoRow>
          <StInfoLabel>공지 내용</StInfoLabel>
          <StInfoValue>{notice.content}</StInfoValue>
        </StInfoRow>
        {images.length > 0 && (
          <StInfoRow>
            <StInfoLabel>이미지</StInfoLabel>
            <StInfoValue>
              <StImages>
                {images.map(({ url, displayOrder }) => (
                  <li key={url}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={url} alt={`공지 이미지 ${displayOrder}`} />
                  </li>
                ))}
              </StImages>
            </StInfoValue>
          </StInfoRow>
        )}
        <StInfoRow>
          <StInfoLabel>링크</StInfoLabel>
          <StInfoValue>{getLinkText(notice)}</StInfoValue>
        </StInfoRow>
      </>
    );
  };

  return (
    <Modal>
      <Global styles={pageScrollLockCSS} />
      <StModal>
        <StModalHeader>
          <StModalTitle>공지 상세</StModalTitle>
          {notice && (
            <Tag variant="default" size="small" shape="pill" type="subtle">
              {STATUS_LABEL[notice.status]}
            </Tag>
          )}
          <StCloseButton type="button" aria-label="닫기" onClick={onClose}>
            <IconXClose />
          </StCloseButton>
        </StModalHeader>

        <StModalBody>{renderContent()}</StModalBody>

        <StModalFooter>
          {notice && (
            <>
              <ActionButton
                type="button"
                variant="secondary"
                size="large"
                onClick={onEdit}>
                수정하기
              </ActionButton>
              {canRemind && (
                <ActionButton
                  type="button"
                  variant="primary"
                  size="large"
                  onClick={onRemind}>
                  리마인드 보내기
                </ActionButton>
              )}
            </>
          )}
        </StModalFooter>
      </StModal>
    </Modal>
  );
}

export default ShowNoticeModal;
