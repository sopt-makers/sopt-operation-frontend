import { Global } from '@emotion/react';
import { IconXClose } from '@sopt-mds/icons';
import { ActionButton, Callout, useSnackBar } from '@sopt-mds/ui';
import { useState } from 'react';
import { useQueryClient } from 'react-query';

import { DoSoptLogo } from '@/assets/icons/SoptLogos';
import {
  pageScrollLockCSS,
  StCloseButton,
  StInfoLabel,
  StInfoRow,
  StInfoValue,
  StModal,
  StModalBody,
  StModalDescription,
  StModalFooter,
  StModalHeader,
  StModalTitle,
} from '@/components/alarmAdmin/alarmOfficial/style';
import {
  getReminderDescription,
  getTargetDescription,
} from '@/components/alarmAdmin/alarmOfficial/utils';
import Modal from '@/components/common/modal';
import { NoticeSummary, postNoticeReminder } from '@/services/api/notice';

import {
  StPreview,
  StPreviewApp,
  StPreviewBody,
  StPreviewContent,
  StPreviewLabel,
  StPreviewLogo,
  StPreviewText,
  StPreviewTitle,
} from './style';

interface Props {
  notice: NoticeSummary;
  onClose: () => void;
}

function RemindNoticeModal({ notice, onClose }: Props) {
  const [isSending, setIsSending] = useState(false);

  const queryClient = useQueryClient();
  const { show: showSnackBar } = useSnackBar();

  const handleClickClose = () => {
    if (isSending) return;
    onClose();
  };

  const handleSend = async () => {
    if (isSending) return;
    setIsSending(true);

    try {
      await postNoticeReminder(notice.id);
      queryClient.invalidateQueries('noticeList');
      queryClient.invalidateQueries(['noticeDetail', notice.id]);
      showSnackBar({ variant: 'success', message: '리마인드 알림을 보냈어요' });
      onClose();
    } catch (error) {
      console.error(error);
      showSnackBar({
        variant: 'error',
        message: '리마인드를 보내지 못했어요. 다시 시도해주세요.',
      });
      setIsSending(false);
    }
  };

  return (
    <Modal>
      <Global styles={pageScrollLockCSS} />
      <StModal>
        <StModalHeader>
          <StModalTitle>리마인드 보내기</StModalTitle>
          <StModalDescription>
            같은 공지를 알림으로 한 번 더 보내요
          </StModalDescription>
          <StCloseButton
            type="button"
            aria-label="닫기"
            onClick={handleClickClose}>
            <IconXClose />
          </StCloseButton>
        </StModalHeader>

        <StModalBody>
          <StPreview>
            <StPreviewLabel>푸시 알림 미리보기</StPreviewLabel>
            <StPreviewContent>
              <StPreviewLogo>
                <DoSoptLogo />
              </StPreviewLogo>
              <StPreviewText>
                <StPreviewApp>SOPT</StPreviewApp>
                <StPreviewTitle>[리마인드] {notice.title}</StPreviewTitle>
                <StPreviewBody>{notice.content}</StPreviewBody>
              </StPreviewText>
            </StPreviewContent>
          </StPreview>

          <StInfoRow>
            <StInfoLabel>발송 대상</StInfoLabel>
            <StInfoValue>{getTargetDescription(notice)}</StInfoValue>
          </StInfoRow>
          <StInfoRow>
            <StInfoLabel>지난 리마인드</StInfoLabel>
            <StInfoValue>{getReminderDescription(notice)}</StInfoValue>
          </StInfoRow>

          <Callout variant="information" showIcon>
            처음 보낸 발송 대상 전체에게 같은 알림이 다시 가요.
          </Callout>
        </StModalBody>

        <StModalFooter>
          <ActionButton
            type="button"
            variant="secondary"
            size="large"
            disabled={isSending}
            onClick={handleClickClose}>
            취소
          </ActionButton>
          <ActionButton
            type="button"
            variant="primary"
            size="large"
            disabled={isSending}
            onClick={handleSend}>
            {isSending ? '보내는 중...' : '리마인드 보내기'}
          </ActionButton>
        </StModalFooter>
      </StModal>
    </Modal>
  );
}

export default RemindNoticeModal;
