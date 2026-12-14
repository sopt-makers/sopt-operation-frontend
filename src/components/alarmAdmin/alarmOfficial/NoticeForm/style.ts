import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { colors, typography } from '@sopt-mds/design-tokens';

import { scrollbarCSS } from '@/components/alarmAdmin/alarmOfficial/style';

export const StField = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 10px;

  min-width: 0;
`;

export const StFieldLabelGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const StFieldLabel = styled.span`
  display: flex;
  align-items: center;
  gap: 2px;

  ${typography.title5}
  color: ${colors.base.gray10};
`;

export const StRequired = styled.span`
  ${typography.label3}
  color: ${colors.fg.brand.default};
`;

export const StOptional = styled.span`
  ${typography.label4}
  color: ${colors.base.gray200};
`;

export const StFieldDescription = styled.p<{ isSmall?: boolean }>`
  ${({ isSmall }) => (isSmall ? typography.label4 : typography.body2)}
  color: ${colors.base.gray200};
`;

export const StFieldError = styled.p`
  margin-top: -4px;
  padding: 0 2px;

  ${typography.label4}
  color: ${colors.base.red400};
`;

export const StSelect = styled.div`
  width: 100%;

  & > div,
  & > div > button {
    width: 100%;
  }
`;

export const selectTriggerCSS = css`
  width: 100%;
  height: 46px;

  border: 1px solid transparent;
  border-radius: 10px;
  background-color: ${colors.base.gray900};
  box-shadow: none;
`;

export const selectTriggerErrorCSS = css`
  border-color: ${colors.base.red400};
`;

export const selectTriggerOpenCSS = css`
  border-color: ${colors.base.gray10};
  background-color: ${colors.base.gray800};

  & > p {
    color: ${colors.base.gray10};
  }
`;

export const selectMenuCSS = (width: number) => css`
  && {
    gap: 0;
    width: ${width}px;
    padding: 8px;

    border: 1px solid ${colors.base.gray700};
    border-radius: 12px;
    background-color: ${colors.base.gray800};
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);

    ${scrollbarCSS}
  }

  && button {
    height: 38px;
    padding: 8px 8px 8px 12px;

    border-radius: 8px;
    ${typography.label2}
    color: ${colors.base.gray10};
  }
`;

export const StFieldRow = styled.div`
  display: flex;
  gap: 12px;

  & > * {
    flex: 1;
  }

  & .react-datepicker-wrapper {
    width: 100%;
  }
`;

export const StChips = styled.div`
  display: flex;
  gap: 8px;
`;

export const StDateTrigger = styled.button<{
  hasError: boolean;
  isSelected: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  width: 100%;
  height: 46px;
  padding: 12px 16px;

  border: 1px solid
    ${({ hasError }) => (hasError ? colors.base.red400 : 'transparent')};
  border-radius: 10px;
  background-color: ${colors.base.gray900};

  font-family: inherit;
  ${typography.label2}
  color: ${({ isSelected }) =>
    isSelected ? colors.base.gray10 : colors.base.gray300};

  & > svg {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    color: ${colors.base.gray10};
  }
`;

export const StTiles = styled.ul`
  display: flex;
  gap: 8px;
`;

export const StImageTile = styled.li<{ isDragging: boolean }>`
  position: relative;

  width: 88px;
  height: 88px;

  border-radius: 8px;
  background-color: ${colors.base.gray700};
  overflow: hidden;

  cursor: grab;

  ${({ isDragging }) =>
    isDragging &&
    css`
      box-shadow: 0 8px 8px rgba(0, 0, 0, 0.5);
      transform: rotate(4deg);
    `}

  &:focus-visible {
    outline: 2px solid ${colors.base.gray10};
    outline-offset: 2px;
  }

  & > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const StRemoveImageButton = styled.button`
  display: flex;
  position: absolute;
  top: 4px;
  right: 4px;

  width: 24px;
  height: 24px;

  color: ${colors.base.gray10};

  & > svg {
    width: 100%;
    height: 100%;
  }
`;

export const StAddTile = styled.label`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;

  width: 88px;
  height: 88px;

  border-radius: 8px;
  background-color: ${colors.base.gray900};

  ${typography.label4}
  color: ${colors.base.gray200};

  cursor: pointer;

  & > svg {
    width: 24px;
    height: 24px;
    color: ${colors.base.gray10};
  }
`;

const tileContentCSS = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  width: 100%;
  height: 100%;

  ${typography.label4}

  & > svg {
    width: 24px;
    height: 24px;
    color: ${colors.base.gray10};
  }
`;

export const StLoadingTile = styled.div`
  ${tileContentCSS}
  gap: 10px;
  color: ${colors.base.gray300};

  & > svg {
    margin-bottom: -4px;
  }
`;

const progress = keyframes`
  from { transform: translateX(-100%); }
  to { transform: translateX(166%); }
`;

export const StProgress = styled.span`
  position: relative;

  width: 60px;
  height: 4px;

  border-radius: 2px;
  background-color: ${colors.base.gray600};
  overflow: hidden;

  &::after {
    position: absolute;
    top: 0;
    left: 0;

    width: 36px;
    height: 100%;

    border-radius: 2px;
    background-color: ${colors.base.gray10};
    animation: ${progress} 1.2s ease-in-out infinite;

    content: '';
  }
`;

export const StErrorTile = styled.button`
  font-family: inherit;
  ${tileContentCSS}
  gap: 10px;

  border: 1.5px solid ${colors.base.red400};
  border-radius: 8px;
  color: ${colors.base.red400};
`;

export const StNote = styled.p`
  margin-top: -4px;
  padding: 0 2px;

  ${typography.label4}
  color: ${colors.base.gray200};
`;

export const contentTextAreaCSS = css`
  margin-top: -2px;

  & > div:has(> textarea) {
    padding-block: 10px;
  }

  & textarea {
    max-height: calc(170px - 20px);
    overflow-y: auto;
    ${scrollbarCSS}
  }
`;
