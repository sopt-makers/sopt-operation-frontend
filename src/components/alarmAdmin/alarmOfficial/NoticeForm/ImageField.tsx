import {
  IconImageOutlined,
  IconImagePlusOutlined,
  IconXClose,
} from '@sopt-mds/icons';
import {
  ChangeEvent,
  DragEvent,
  KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from 'react';

import FormField from './FormField';
import {
  StAddTile,
  StErrorTile,
  StImageTile,
  StLoadingTile,
  StNote,
  StProgress,
  StRemoveImageButton,
  StTiles,
} from './style';
import { NoticeImage } from './useNoticeForm';

const MAX_IMAGE_COUNT = 6;
const MAX_IMAGE_SIZE = 1024 * 1024;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const isAcceptable = (file: File) =>
  ACCEPTED_TYPES.includes(file.type) && file.size <= MAX_IMAGE_SIZE;

interface Props {
  images: NoticeImage[];
  errorMessage?: string;
  onAdd: (files: File[]) => void;
  onRetry: (id: string) => void;
  onRemove: (id: string) => void;
  onReorder: (images: NoticeImage[]) => void;
}

function ImageField({
  images,
  errorMessage,
  onAdd,
  onRetry,
  onRemove,
  onReorder,
}: Props) {
  const [fileErrorMessage, setFileErrorMessage] = useState<string>();
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const tileRefs = useRef(new Map<string, HTMLLIElement>());
  const focusIdRef = useRef<string | null>(null);
  useEffect(() => {
    if (!focusIdRef.current) return;
    tileRefs.current.get(focusIdRef.current)?.focus();
    focusIdRef.current = null;
  }, [images]);

  const isFull = images.length >= MAX_IMAGE_COUNT;

  const addFiles = (files: File[]) => {
    const acceptableFiles = files.filter(isAcceptable);
    setFileErrorMessage(
      acceptableFiles.length < files.length
        ? '1mb 이하의 jpg, png, webp 파일만 올릴 수 있어요'
        : undefined,
    );

    const addableFiles = acceptableFiles.slice(
      0,
      MAX_IMAGE_COUNT - images.length,
    );
    if (addableFiles.length > 0) onAdd(addableFiles);
  };

  const handleSelectFiles = (e: ChangeEvent<HTMLInputElement>) => {
    addFiles(Array.from(e.target.files ?? []));
    e.target.value = '';
  };

  const moveImage = (from: number, to: number) => {
    if (from === to || to < 0 || to >= images.length) return;

    const next = [...images];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onReorder(next);
  };

  const handleTileDrop = (e: DragEvent<HTMLLIElement>, dropIndex: number) => {
    if (dragIndex === null) return;

    e.preventDefault();
    e.stopPropagation();
    setDragIndex(null);
    moveImage(dragIndex, dropIndex);
  };

  const handleFileDrop = (e: DragEvent<HTMLUListElement>) => {
    e.preventDefault();
    if (dragIndex !== null || isFull) return;
    addFiles(Array.from(e.dataTransfer.files));
  };

  const handleTileKeyDown = (
    e: KeyboardEvent<HTMLLIElement>,
    index: number,
  ) => {
    const offset = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!offset || e.target !== e.currentTarget) return;

    e.preventDefault();
    focusIdRef.current = images[index].id;
    moveImage(index, index + offset);
  };

  const renderTileContent = (image: NoticeImage, index: number) => {
    switch (image.status) {
      case 'uploading':
        return (
          <StLoadingTile>
            <IconImageOutlined />
            <StProgress />
            올리는 중
          </StLoadingTile>
        );
      case 'error':
        return (
          <StErrorTile
            type="button"
            aria-label={`이미지 ${index + 1} 다시 올리기`}
            onClick={() => onRetry(image.id)}>
            <IconImageOutlined />
            다시 시도
          </StErrorTile>
        );
      default:
        return (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.previewUrl} alt={`첨부 이미지 ${index + 1}`} />
            <StRemoveImageButton
              type="button"
              aria-label={`이미지 ${index + 1} 삭제`}
              onClick={() => {
                setFileErrorMessage(undefined);
                onRemove(image.id);
              }}>
              <IconXClose />
            </StRemoveImageButton>
          </>
        );
    }
  };

  return (
    <FormField
      label="이미지 첨부"
      optional
      description="jpg, png, webp 파일을 장당 1mb 이하로 6장까지 올릴 수 있어요. 드래그로 순서를 바꿀 수 있어요."
      isDescriptionSmall
      errorMessage={errorMessage ?? fileErrorMessage}>
      <StTiles onDragOver={(e) => e.preventDefault()} onDrop={handleFileDrop}>
        {images.map((image, index) => (
          <StImageTile
            key={image.id}
            ref={(node) => {
              if (node) tileRefs.current.set(image.id, node);
              else tileRefs.current.delete(image.id);
            }}
            tabIndex={0}
            aria-label={`이미지 ${index + 1}. 좌우 화살표 키로 순서를 바꿀 수 있어요`}
            draggable
            isDragging={dragIndex === index}
            onDragStart={() => setDragIndex(index)}
            onDragEnd={() => setDragIndex(null)}
            onDrop={(e) => handleTileDrop(e, index)}
            onKeyDown={(e) => handleTileKeyDown(e, index)}>
            {renderTileContent(image, index)}
          </StImageTile>
        ))}
        {!isFull && (
          <li>
            <StAddTile>
              <input
                type="file"
                accept={ACCEPTED_TYPES.join(',')}
                multiple
                hidden
                onChange={handleSelectFiles}
              />
              <IconImagePlusOutlined />
              {images.length}/{MAX_IMAGE_COUNT}
            </StAddTile>
          </li>
        )}
      </StTiles>
      {isFull && !errorMessage && (
        <StNote>이미지는 {MAX_IMAGE_COUNT}장까지 첨부할 수 있어요</StNote>
      )}
    </FormField>
  );
}

export default ImageField;
