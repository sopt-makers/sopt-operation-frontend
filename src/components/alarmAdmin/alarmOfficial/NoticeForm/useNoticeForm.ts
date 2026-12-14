import { useSnackBar } from '@sopt-mds/ui';
import dayjs from 'dayjs';
import { useEffect, useRef, useState } from 'react';

import { uploadNoticeImages } from '@/services/api/notice';

export interface NoticeImage {
  id: string;
  previewUrl: string;
  status: 'uploading' | 'done' | 'error';
  url?: string;
  file?: File;
}

export const toUploadedImage = (url: string): NoticeImage => ({
  id: url,
  previewUrl: url,
  url,
  status: 'done',
});

export interface NoticeFormValues {
  title: string;
  content: string;
  images: NoticeImage[];
  linkType: LINK_TYPE;
  webLink: string;
  appLink: string;
  date: Date | null;
  time: string;
}

export const EMPTY_NOTICE_FORM: NoticeFormValues = {
  title: '',
  content: '',
  images: [],
  linkType: 'NONE',
  webLink: '',
  appLink: '',
  date: null,
  time: '',
};

const serialize = ({ images, date, ...rest }: NoticeFormValues) =>
  JSON.stringify({
    ...rest,
    images: images.map(({ url, previewUrl }) => url ?? previewUrl),
    date: date ? dayjs(date).format('YYYY-MM-DD') : null,
  });

const LINK_ERROR_MESSAGE: Record<Exclude<LINK_TYPE, 'NONE'>, string> = {
  WEB: '링크를 입력해주세요',
  APP: '이동할 화면을 선택해주세요',
};

export const useNoticeForm = (
  initialValues: NoticeFormValues,
  hasSchedule: boolean,
) => {
  const [values, setValues] = useState(initialValues);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [initialSnapshot] = useState(() => serialize(initialValues));

  const { show: showSnackBar } = useSnackBar();

  const update = (patch: Partial<NoticeFormValues>) =>
    setValues((prev) => ({ ...prev, ...patch }));

  const patchImage = (id: string, patch: Partial<NoticeImage>) =>
    setValues((prev) => ({
      ...prev,
      images: prev.images.map((image) =>
        image.id === id ? { ...image, ...patch } : image,
      ),
    }));

  const imageIdRef = useRef(0);

  const uploadImage = async (id: string, file: File) => {
    try {
      const [url] = await uploadNoticeImages([file]);
      patchImage(id, { status: 'done', url });
    } catch (error) {
      console.error(error);
      patchImage(id, { status: 'error' });
    }
  };

  const addImages = (files: File[]) => {
    const added: NoticeImage[] = files.map((file) => ({
      id: `new-${imageIdRef.current++}`,
      previewUrl: URL.createObjectURL(file),
      status: 'uploading',
      file,
    }));

    setValues((prev) => ({ ...prev, images: [...prev.images, ...added] }));
    added.forEach(({ id, file }) => file && uploadImage(id, file));
  };

  const retryImage = (id: string) => {
    const file = values.images.find((image) => image.id === id)?.file;
    if (!file) return;

    patchImage(id, { status: 'uploading' });
    uploadImage(id, file);
  };

  const removeImage = (id: string) => {
    const target = values.images.find((image) => image.id === id);
    if (target?.file) URL.revokeObjectURL(target.previewUrl);
    setValues((prev) => ({
      ...prev,
      images: prev.images.filter((image) => image.id !== id),
    }));
  };

  const imagesRef = useRef(values.images);
  imagesRef.current = values.images;
  useEffect(
    () => () =>
      imagesRef.current.forEach(
        ({ file, previewUrl }) => file && URL.revokeObjectURL(previewUrl),
      ),
    [],
  );

  const link =
    values.linkType === 'WEB' ? values.webLink.trim() : values.appLink;

  const validationErrors = {
    title: !values.title.trim() ? '공지 제목을 입력해주세요' : undefined,
    content: !values.content.trim() ? '공지 내용을 입력해주세요' : undefined,
    link:
      values.linkType !== 'NONE' && !link
        ? LINK_ERROR_MESSAGE[values.linkType]
        : undefined,
    date: hasSchedule && !values.date ? '발송 날짜를 선택해주세요' : undefined,
    time: hasSchedule && !values.time ? '발송 시간을 선택해주세요' : undefined,
  };

  const isImageUploading = values.images.some(
    ({ status }) => status === 'uploading',
  );
  const imageErrorMessage = values.images.some(
    ({ status }) => status === 'error',
  )
    ? '이미지를 올리지 못했어요. 타일을 눌러 다시 시도해주세요.'
    : undefined;

  const hasError =
    Object.values(validationErrors).some(Boolean) || !!imageErrorMessage;

  const validate = ({
    uploadingMessage = '이미지를 다 올린 뒤 보낼 수 있어요',
  } = {}) => {
    setIsSubmitted(true);

    if (isImageUploading) {
      showSnackBar({ variant: 'alert', message: uploadingMessage });
      return false;
    }
    return !hasError;
  };

  const toRequest = () => {
    const imageUrls = values.images.flatMap(({ url }) => (url ? [url] : []));

    return {
      title: values.title.trim(),
      content: values.content.trim(),
      linkType: values.linkType,
      link: values.linkType === 'NONE' ? undefined : link,
      imageUrls,
      postDate:
        hasSchedule && values.date
          ? dayjs(values.date).format('YYYY-MM-DD')
          : undefined,
      postTime: hasSchedule ? values.time : undefined,
    };
  };

  return {
    values,
    update,
    errors: (isSubmitted ? validationErrors : {}) as Partial<
      typeof validationErrors
    >,
    imageErrorMessage,
    isDirty: serialize(values) !== initialSnapshot,
    validate,
    toRequest,
    addImages,
    retryImage,
    removeImage,
  };
};

export type NoticeForm = ReturnType<typeof useNoticeForm>;
