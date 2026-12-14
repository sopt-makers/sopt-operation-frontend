import styled from '@emotion/styled';
import { colors, typography } from '@sopt-mds/design-tokens';

export const StPreview = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const StPreviewLabel = styled.span`
  ${typography.label4}
  color: ${colors.base.gray200};
`;

export const StPreviewContent = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;

  padding: 16px;

  border-radius: 12px;
  background-color: ${colors.base.gray900};
`;

export const StPreviewLogo = styled.div`
  flex-shrink: 0;

  width: 36px;
  height: 36px;

  border-radius: 5.6px;
  background-color: ${colors.base.gray950};
  overflow: hidden;

  & > svg {
    width: 100%;
    height: 100%;
  }
`;

export const StPreviewText = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;

  min-width: 0;

  & > * {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const StPreviewApp = styled.span`
  ${typography.label4}
  color: ${colors.base.gray200};
`;

export const StPreviewBody = styled.p`
  ${typography.label4}
  color: ${colors.base.gray300};
`;

export const StPreviewTitle = styled.span`
  ${typography.label3}
  color: ${colors.base.gray10};
`;
