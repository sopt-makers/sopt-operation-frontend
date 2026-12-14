import 'react-datepicker/dist/react-datepicker.css';

import { ClassNames } from '@emotion/react';
import { IconChevronDown } from '@sopt-mds/icons';
import { Chip, TextArea, TextField } from '@sopt-mds/ui';
import dayjs from 'dayjs';
import { forwardRef, useLayoutEffect, useRef } from 'react';
import DatePicker from 'react-datepicker';

import { DEEP_LINK_OPTIONS } from '@/components/alarmAdmin/alarmOfficial/utils';
import zIndex from '@/utils/zIndex';

import FormField, { FormSelect } from './FormField';
import ImageField from './ImageField';
import {
  contentTextAreaCSS,
  StChips,
  StDateTrigger,
  StFieldRow,
} from './style';
import { NoticeForm as NoticeFormState } from './useNoticeForm';

const TITLE_MAX_LENGTH = 20;

const LINK_TYPE_OPTIONS: { label: string; value: LINK_TYPE }[] = [
  { label: '첨부 안 함', value: 'NONE' },
  { label: '웹사이트', value: 'WEB' },
  { label: '앱 내 화면', value: 'APP' },
];

const RESERVABLE_TIME_OPTIONS = Array.from({ length: 26 }, (_, i) => {
  const time = `${String(8 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`;
  return { label: time, value: time };
});

interface Props {
  form: NoticeFormState;
  hasSchedule: boolean;
}

function NoticeForm({ form, hasSchedule }: Props) {
  const { values, update, errors } = form;

  const contentRef = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const textArea = contentRef.current;
    if (!textArea || document.activeElement !== textArea) return;
    if (textArea.selectionEnd === textArea.value.length) {
      textArea.scrollTop = textArea.scrollHeight;
    }
  }, [values.content]);

  const handleChangeTitle = (title: string) => {
    update({ title: Array.from(title).slice(0, TITLE_MAX_LENGTH).join('') });
  };

  return (
    <>
      <TextField
        label="공지 제목"
        required
        placeholder="ex. 12월 정기 총회 안내"
        value={values.title}
        onValueChange={handleChangeTitle}
        helperText="공백 포함 20자까지 입력할 수 있어요"
        errorMessage={errors.title}
      />

      <TextArea
        ref={contentRef}
        css={contentTextAreaCSS}
        label="공지 내용"
        required
        placeholder="회원들이 꼭 알아야 할 일정, 장소, 준비물 등을 입력해주세요"
        value={values.content}
        onValueChange={(content) => update({ content })}
        error={!!errors.content}
        helperText={errors.content}
        rows={1}
        autoSize
      />

      <ImageField
        images={values.images}
        errorMessage={form.imageErrorMessage}
        onAdd={form.addImages}
        onRetry={form.retryImage}
        onRemove={form.removeImage}
        onReorder={(images) => update({ images })}
      />

      <FormField label="링크 첨부" errorMessage={errors.link}>
        <StChips>
          {LINK_TYPE_OPTIONS.map(({ label, value }) => (
            <Chip
              key={value}
              size="small"
              data-selected={values.linkType === value}
              onClick={() => update({ linkType: value })}>
              {label}
            </Chip>
          ))}
        </StChips>
        {values.linkType === 'WEB' && (
          <TextField
            placeholder="https://"
            value={values.webLink}
            onValueChange={(webLink) => update({ webLink })}
            aria-label="웹사이트 링크"
          />
        )}
        {values.linkType === 'APP' && (
          <FormSelect
            options={DEEP_LINK_OPTIONS}
            defaultValue={values.appLink}
            placeholder="이동할 화면을 선택해주세요"
            menuWidth={576}
            visibleOptions={10 / 3}
            hasError={!!errors.link}
            onChange={(appLink) => update({ appLink })}
          />
        )}
      </FormField>

      {hasSchedule && (
        <StFieldRow>
          <FormField
            label="발송 날짜"
            required
            description="오늘부터 선택할 수 있어요"
            errorMessage={errors.date}>
            <ClassNames>
              {({ css }) => (
                <DatePicker
                  selected={values.date}
                  onChange={(date: Date | null) => date && update({ date })}
                  minDate={new Date()}
                  portalId="alarm-date-picker-portal"
                  popperClassName={css`
                    z-index: ${zIndex.select};
                  `}
                  customInput={
                    <DateTrigger
                      label={
                        values.date
                          ? dayjs(values.date).format('YYYY-MM-DD')
                          : undefined
                      }
                      hasError={!!errors.date}
                    />
                  }
                />
              )}
            </ClassNames>
          </FormField>

          <FormField
            label="발송 시간"
            required
            description="21:00 ~ 08:00에는 예약할 수 없어요"
            errorMessage={errors.time}>
            <FormSelect
              options={RESERVABLE_TIME_OPTIONS}
              defaultValue={values.time}
              placeholder="시간을 선택해주세요"
              menuWidth={282}
              hasError={!!errors.time}
              onChange={(time) => update({ time })}
            />
          </FormField>
        </StFieldRow>
      )}
    </>
  );
}

export default NoticeForm;

interface DateTriggerProps {
  label?: string;
  hasError: boolean;
  onClick?: () => void;
}

const DateTrigger = forwardRef<HTMLButtonElement, DateTriggerProps>(
  ({ label, hasError, onClick }, ref) => (
    <StDateTrigger
      ref={ref}
      type="button"
      hasError={hasError}
      isSelected={!!label}
      onClick={onClick}>
      <span>{label ?? '날짜를 선택해주세요'}</span>
      <IconChevronDown />
    </StDateTrigger>
  ),
);
DateTrigger.displayName = 'DateTrigger';
