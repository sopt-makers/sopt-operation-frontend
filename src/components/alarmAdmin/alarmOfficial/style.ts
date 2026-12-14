import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { colors, typography } from '@sopt-mds/design-tokens';

export const scrollbarCSS = css`
  &::-webkit-scrollbar {
    width: 12px;
  }

  &::-webkit-scrollbar-thumb {
    border: 4px solid transparent;
    border-radius: 6px;
    background-color: ${colors.base.gray400};
    background-clip: padding-box;
    box-shadow: none;
  }
`;

export const StInfoRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
`;

export const StInfoLabel = styled.span`
  flex-shrink: 0;
  width: 96px;

  ${typography.label3}
  color: ${colors.base.gray200};
`;

export const StInfoValue = styled.div`
  flex: 1;
  min-width: 0;

  ${typography.body2}
  line-height: 1.6;
  color: ${colors.base.gray100};
  white-space: pre-wrap;
  word-break: break-word;
`;

export const pageScrollLockCSS = css`
  html:root {
    overflow: hidden;
    padding-right: 12px;
  }
`;

export const StModal = styled.section`
  display: flex;
  flex-direction: column;

  width: 640px;
  max-height: min(900px, calc(100vh - 80px));
`;

export const StModalForm = styled(StModal.withComponent('form'))`
  height: min(900px, calc(100vh - 80px));
`;

export const StModalHeader = styled.header`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 10px;

  padding: 28px 32px;
`;

export const StModalTitle = styled.h2`
  flex-shrink: 0;

  ${typography.heading3}
  color: ${colors.base.gray10};
`;

export const StModalDescription = styled.p`
  flex: 1;
  min-width: 0;

  ${typography.label4}
  color: ${colors.base.gray200};
`;

export const StCloseButton = styled.button`
  display: flex;
  flex-shrink: 0;

  width: 24px;
  height: 24px;
  margin-left: auto;

  color: ${colors.base.gray10};

  & > svg {
    width: 100%;
    height: 100%;
  }
`;

export const StModalBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 24px;

  min-height: 0;
  padding: 0 20px 0 32px;

  overflow-y: auto;
  scrollbar-gutter: stable;
  ${scrollbarCSS}

  &:has([data-select-open='true']) {
    overflow-y: hidden;
  }
`;

export const StModalFooter = styled.footer`
  display: flex;
  flex-shrink: 0;
  justify-content: flex-end;
  gap: 12px;

  padding: 28px 32px;
`;

export const StMessage = styled.p`
  padding: 40px 0;

  text-align: center;
  ${typography.body2}
  color: ${colors.base.gray300};
`;
