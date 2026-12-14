import { Global } from '@emotion/react';
import { IconLink, IconXClose } from '@sopt-mds/icons';
import { ActionButton, useSnackBar } from '@sopt-mds/ui';
import { ChangeEvent, FormEvent, useState } from 'react';
import { useQueryClient } from 'react-query';
import { useRecoilValue } from 'recoil';

import NoticeForm from '@/components/alarmAdmin/alarmOfficial/NoticeForm';
import FormField, {
  FormSelect,
} from '@/components/alarmAdmin/alarmOfficial/NoticeForm/FormField';
import { StFieldRow } from '@/components/alarmAdmin/alarmOfficial/NoticeForm/style';
import {
  EMPTY_NOTICE_FORM,
  useNoticeForm,
} from '@/components/alarmAdmin/alarmOfficial/NoticeForm/useNoticeForm';
import {
  pageScrollLockCSS,
  StCloseButton,
  StModalBody,
  StModalDescription,
  StModalFooter,
  StModalForm,
  StModalHeader,
  StModalTitle,
} from '@/components/alarmAdmin/alarmOfficial/style';
import {
  getTargetText,
  TARGET_PART_LABEL,
} from '@/components/alarmAdmin/alarmOfficial/utils';
import ConfirmModal from '@/components/common/confirmModal';
import Modal from '@/components/common/modal';
import { currentGenerationState } from '@/recoil/atom';
import {
  NoticeSendType,
  NoticeTargetPart,
  postNotice,
} from '@/services/api/notice';
import { useGetNoticeTargetCount } from '@/services/api/notice/query';
import { readPlaygroundId } from '@/utils/alarm';

import { StCsvUploader, StRemoveButton } from './style';

const TARGET_TYPE_OPTIONS: { label: string; value: TARGET_TYPE }[] = [
  { label: '활동 회원', value: 'ACTIVE' },
  { label: 'CSV 첨부', value: 'CSV' },
  { label: '전체 회원', value: 'ALL' },
];

const TARGET_PARTS: NoticeTargetPart[] = [
  'ALL',
  'PLAN',
  'DESIGN',
  'SERVER',
  'iOS',
  'ANDROID',
  'WEB',
];

const PART_OPTIONS = TARGET_PARTS.map((part) => ({
  label: TARGET_PART_LABEL[part],
  value: part,
}));

const SEND_TYPE_TEXT: Record<
  NoticeSendType,
  Record<
    'title' | 'description' | 'submit' | 'submitting' | 'success' | 'error',
    string
  >
> = {
  INSTANT: {
    title: '공식 공지 즉시 발송',
    description: '공식 앱의 ‘공식 공지’ 탭에 올리고 알림을 바로 보내요',
    submit: '공지 보내기',
    submitting: '보내는 중...',
    success: '공지를 보냈어요',
    error: '공지를 보내지 못했어요. 다시 시도해주세요.',
  },
  RESERVED: {
    title: '공식 공지 예약 발송',
    description: '설정한 날짜와 시간에 공지를 게시하고 알림을 보내요',
    submit: '공지 예약하기',
    submitting: '예약하는 중...',
    success: '공지를 예약했어요',
    error: '공지를 예약하지 못했어요. 다시 시도해주세요.',
  },
};

type Target =
  | { type: 'ACTIVE'; part: NoticeTargetPart | null }
  | { type: 'CSV'; file: { name: string; targetList: string[] } | null }
  | { type: 'ALL' };

const INITIAL_TARGET: Record<TARGET_TYPE, Target> = {
  ACTIVE: { type: 'ACTIVE', part: null },
  CSV: { type: 'CSV', file: null },
  ALL: { type: 'ALL' },
};

const getTargetError = (target: Target) => {
  if (target.type === 'ACTIVE' && !target.part) {
    return '발송 파트를 선택해주세요';
  }
  if (target.type === 'CSV' && !target.file?.targetList.length) {
    return 'CSV 파일을 첨부해주세요';
  }
};

interface Props {
  sendType: NoticeSendType;
  onClose: () => void;
}

function CreateNoticeModal({ sendType, onClose }: Props) {
  const isReserved = sendType === 'RESERVED';

  const text = SEND_TYPE_TEXT[sendType];

  const [target, setTarget] = useState<Target>(INITIAL_TARGET.ACTIVE);
  const form = useNoticeForm(EMPTY_NOTICE_FORM, isReserved);

  const [isTargetSubmitted, setIsTargetSubmitted] = useState(false);
  const [openDialog, setOpenDialog] = useState<'exit' | 'send' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentGeneration = useRecoilValue(currentGenerationState);
  const queryClient = useQueryClient();
  const { show: showSnackBar } = useSnackBar();

  const targetPart = target.type === 'ACTIVE' ? target.part : null;
  const { data: fetchedTargetCount = null } = useGetNoticeTargetCount(
    target.type,
    targetPart ?? undefined,
  );
  const targetList =
    target.type === 'CSV' ? (target.file?.targetList ?? []) : undefined;
  const targetCount = targetList?.length ?? fetchedTargetCount;

  const targetError = getTargetError(target);
  const visibleTargetError = isTargetSubmitted ? targetError : undefined;

  const isTargetDirty = target.type !== 'ACTIVE' || targetPart !== null;
  const isDirty = form.isDirty || isTargetDirty;

  const handleUploadCsv = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const targetList = await readPlaygroundId(file);
      setTarget((prev) => {
        if (prev.type !== 'CSV') return prev;
        return { type: 'CSV', file: { name: file.name, targetList } };
      });
    } catch (error) {
      console.error('파일을 읽는데 실패했습니다.', error);
      e.target.value = '';
    }
  };

  const handleClickClose = () => {
    if (isSubmitting) return;
    if (!isDirty) return onClose();
    setOpenDialog('exit');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const isFormValid = form.validate();
    setIsTargetSubmitted(true);
    if (!isFormValid || targetError) return;

    if (isReserved) {
      createNotice();
    } else {
      setOpenDialog('send');
    }
  };

  const createNotice = async () => {
    setIsSubmitting(true);

    try {
      await postNotice({
        ...form.toRequest(),
        sendType,
        targetType: target.type,
        part: targetPart ?? undefined,
        createdGeneration: parseInt(currentGeneration),
        targetList,
      });

      queryClient.invalidateQueries('noticeList');
      showSnackBar({ variant: 'success', message: text.success });
      onClose();
    } catch (error) {
      console.error(error);
      showSnackBar({ variant: 'error', message: text.error });
      setIsSubmitting(false);
    }
  };

  const getSubmitLabel = () => {
    if (isSubmitting) return text.submitting;
    if (isReserved || targetCount === null) return text.submit;
    return `${targetCount}명에게 보내기`;
  };

  const confirmTarget = `${getTargetText({
    targetType: target.type,
    targetPart,
  })}${targetCount !== null ? ` ${targetCount}명` : ''}`;

  return (
    <Modal>
      <Global styles={pageScrollLockCSS} />
      <StModalForm noValidate onSubmit={handleSubmit}>
        <StModalHeader>
          <StModalTitle>{text.title}</StModalTitle>
          <StModalDescription>{text.description}</StModalDescription>
          <StCloseButton
            type="button"
            aria-label="닫기"
            onClick={handleClickClose}>
            <IconXClose />
          </StCloseButton>
        </StModalHeader>

        <StModalBody>
          <StFieldRow>
            <FormField label="발송 대상" required>
              <FormSelect
                options={TARGET_TYPE_OPTIONS}
                defaultValue={target.type}
                menuWidth={282}
                onChange={(type) => setTarget(INITIAL_TARGET[type])}
              />
            </FormField>

            {target.type === 'ACTIVE' && (
              <FormField
                label="발송 파트"
                required
                errorMessage={visibleTargetError}>
                <FormSelect
                  options={PART_OPTIONS}
                  defaultValue={target.part}
                  placeholder="파트를 선택해주세요"
                  menuWidth={282}
                  hasError={!!visibleTargetError}
                  onChange={(part) => setTarget({ type: 'ACTIVE', part })}
                />
              </FormField>
            )}
          </StFieldRow>

          {target.type === 'CSV' && (
            <FormField
              label="CSV 파일 첨부"
              required
              errorMessage={visibleTargetError}>
              <StCsvUploader
                hasError={!!visibleTargetError}
                isUploaded={!!target.file}>
                {target.file ? (
                  <>
                    <span>{target.file.name}</span>
                    <StRemoveButton
                      type="button"
                      aria-label="CSV 파일 삭제"
                      onClick={() => setTarget(INITIAL_TARGET.CSV)}>
                      <IconXClose />
                    </StRemoveButton>
                  </>
                ) : (
                  <label>
                    <input
                      type="file"
                      accept=".csv"
                      hidden
                      onChange={handleUploadCsv}
                    />
                    눌러서 CSV 파일 첨부하기
                    <IconLink />
                  </label>
                )}
              </StCsvUploader>
            </FormField>
          )}

          <NoticeForm form={form} hasSchedule={isReserved} />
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
            disabled={isSubmitting}>
            {getSubmitLabel()}
          </ActionButton>
        </StModalFooter>
      </StModalForm>

      <ConfirmModal
        isOpen={openDialog === 'exit'}
        title="공지 작성을 그만두시겠어요?"
        description="작성한 내용은 저장되지 않아요."
        cancelText="계속 작성하기"
        confirmText="나가기"
        onConfirm={onClose}
        onClose={() => setOpenDialog(null)}
      />
      <ConfirmModal
        isOpen={openDialog === 'send'}
        title="공식 공지를 보내시겠어요?"
        description={`${confirmTarget}에게 바로 게시되고 알림이 가요. 보낸 뒤에는 취소할 수 없어요.`}
        cancelText="돌아가기"
        confirmText="보내기"
        onConfirm={() => {
          setOpenDialog(null);
          createNotice();
        }}
        onClose={() => setOpenDialog(null)}
      />
    </Modal>
  );
}

export default CreateNoticeModal;
