import { Global } from '@emotion/react';
import { IconLockOutlined, IconXClose } from '@sopt-mds/icons';
import { ActionButton, Callout, Tag, useSnackBar } from '@sopt-mds/ui';
import dayjs from 'dayjs';
import { FormEvent, useState } from 'react';
import { useQueryClient } from 'react-query';

import NoticeForm from '@/components/alarmAdmin/alarmOfficial/NoticeForm';
import {
  NoticeFormValues,
  toUploadedImage,
  useNoticeForm,
} from '@/components/alarmAdmin/alarmOfficial/NoticeForm/useNoticeForm';
import {
  pageScrollLockCSS,
  StCloseButton,
  StMessage,
  StModal,
  StModalBody,
  StModalDescription,
  StModalFooter,
  StModalForm,
  StModalHeader,
  StModalTitle,
} from '@/components/alarmAdmin/alarmOfficial/style';
import {
  getServerErrorMessage,
  getTargetDescription,
  NOTICE_ERROR_MESSAGE,
  STATUS_LABEL,
} from '@/components/alarmAdmin/alarmOfficial/utils';
import ConfirmModal from '@/components/common/confirmModal';
import Modal from '@/components/common/modal';
import { NoticeDetail, putNotice } from '@/services/api/notice';
import { useGetNoticeDetail } from '@/services/api/notice/query';

import {
  StLockedCaption,
  StLockedLabel,
  StLockedRow,
  StLockedTarget,
  StLockedValue,
} from './style';

interface Props {
  noticeId: number;
  onClose: () => void;
}

function EditNoticeModal({ noticeId, onClose }: Props) {
  const {
    data: notice,
    isError,
    isFetchedAfterMount,
  } = useGetNoticeDetail(noticeId);

  if (notice && isFetchedAfterMount && !isError) {
    return <EditForm notice={notice} onClose={onClose} />;
  }

  return (
    <Modal>
      <Global styles={pageScrollLockCSS} />
      <StModal>
        <StModalHeader>
          <StModalTitle>공식 공지 수정</StModalTitle>
          <StCloseButton type="button" aria-label="닫기" onClick={onClose}>
            <IconXClose />
          </StCloseButton>
        </StModalHeader>
        <StModalBody>
          <StMessage>
            {isError
              ? '공지를 불러오지 못했어요. 다시 시도해주세요.'
              : '공지를 불러오는 중이에요'}
          </StMessage>
        </StModalBody>
        <StModalFooter />
      </StModal>
    </Modal>
  );
}

export default EditNoticeModal;

const toFormValues = (notice: NoticeDetail): NoticeFormValues => {
  const intendedAt = dayjs(notice.intendedAt);

  return {
    title: notice.title,
    content: notice.content,
    images: [...notice.images]
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .map(({ url }) => toUploadedImage(url)),
    linkType: notice.linkType,
    webLink: notice.linkType === 'WEB' ? (notice.link ?? '') : '',
    appLink: notice.linkType === 'APP' ? (notice.link ?? '') : '',
    date: intendedAt.startOf('day').toDate(),
    time: intendedAt.format('HH:mm'),
  };
};

interface EditFormProps {
  notice: NoticeDetail;
  onClose: () => void;
}

function EditForm({ notice, onClose }: EditFormProps) {
  const isScheduled = notice.status === 'SCHEDULED';

  const [initialValues] = useState(() => toFormValues(notice));
  const form = useNoticeForm(initialValues, isScheduled);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openDialog, setOpenDialog] = useState<'exit' | 'alreadySent' | null>(
    null,
  );

  const queryClient = useQueryClient();
  const { show: showSnackBar } = useSnackBar();

  const refreshNotice = () => {
    queryClient.invalidateQueries('noticeList');
    queryClient.invalidateQueries(['noticeDetail', notice.id]);
  };

  const handleClickClose = () => {
    if (isSubmitting) return;
    if (!form.isDirty) return onClose();
    setOpenDialog('exit');
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !form.validate({
        uploadingMessage: '이미지를 다 올린 뒤 저장할 수 있어요',
      })
    ) {
      return;
    }

    setIsSubmitting(true);

    try {
      await putNotice(notice.id, form.toRequest());

      refreshNotice();
      showSnackBar({ variant: 'success', message: '수정 사항을 저장했어요' });
      onClose();
    } catch (error) {
      console.error(error);
      setIsSubmitting(false);

      const message = getServerErrorMessage(error);

      if (message === NOTICE_ERROR_MESSAGE.ALREADY_SENT) {
        setOpenDialog('alreadySent');
        return;
      }

      showSnackBar({
        variant: 'error',
        message:
          message === NOTICE_ERROR_MESSAGE.SENDING_SOON
            ? '발송 1분 전부터는 수정할 수 없어요. 발송 뒤에 수정해주세요.'
            : '수정 사항을 저장하지 못했어요. 다시 시도해주세요.',
      });
    }
  };

  const handleCloseAlreadySent = () => {
    refreshNotice();
    onClose();
  };

  return (
    <Modal>
      <Global styles={pageScrollLockCSS} />
      <StModalForm noValidate onSubmit={handleSubmit}>
        <StModalHeader>
          <StModalTitle>공식 공지 수정</StModalTitle>
          <Tag variant="default" size="small" shape="pill" type="subtle">
            {STATUS_LABEL[notice.status]}
          </Tag>
          <StModalDescription>
            {isScheduled
              ? '예약 시간 전까지 내용을 고칠 수 있어요'
              : '공식 앱에 게시된 공지 내용을 고쳐요'}
          </StModalDescription>
          <StCloseButton
            type="button"
            aria-label="닫기"
            onClick={handleClickClose}>
            <IconXClose />
          </StCloseButton>
        </StModalHeader>

        <StModalBody>
          {!isScheduled && (
            <Callout variant="information" showIcon>
              수정해도 알림은 다시 가지 않아요. 다시 확인받아야 하는 변경이라면
              저장한 뒤 리마인드를 보내주세요.
            </Callout>
          )}

          <StLockedTarget>
            <StLockedRow>
              <IconLockOutlined />
              <StLockedLabel>발송 대상</StLockedLabel>
              <StLockedValue>{getTargetDescription(notice)}</StLockedValue>
            </StLockedRow>
            <StLockedCaption>
              {isScheduled
                ? '예약 후에는 대상과 파트를 바꿀 수 없어요. 바꾸려면 삭제 후 다시 예약해주세요.'
                : '발송한 뒤에는 대상과 파트를 바꿀 수 없어요'}
            </StLockedCaption>
          </StLockedTarget>

          <NoticeForm form={form} hasSchedule={isScheduled} />
        </StModalBody>

        <StModalFooter>
          <ActionButton
            type="button"
            variant="secondary"
            size="large"
            disabled={isSubmitting}
            onClick={handleClickClose}>
            취소
          </ActionButton>
          <ActionButton
            type="submit"
            variant="primary"
            size="large"
            disabled={isSubmitting || !form.isDirty}>
            {isSubmitting ? '저장하는 중...' : '수정 사항 저장하기'}
          </ActionButton>
        </StModalFooter>
      </StModalForm>

      <ConfirmModal
        isOpen={openDialog === 'exit'}
        title="수정 화면을 나가시겠어요?"
        description="저장되지 않은 변경 사항은 사라져요."
        cancelText="계속 수정하기"
        confirmText="나가기"
        onConfirm={onClose}
        onClose={() => setOpenDialog(null)}
      />
      <ConfirmModal
        isOpen={openDialog === 'alreadySent'}
        title="이미 발송된 공지예요"
        description="수정하는 사이 예약 시간이 지나 공지가 발송되었어요. ‘발송 완료’ 탭에서 공지를 다시 열어 수정해주세요."
        confirmText="확인"
        onConfirm={handleCloseAlreadySent}
        onClose={handleCloseAlreadySent}
      />
    </Modal>
  );
}
