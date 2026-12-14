import styled from '@emotion/styled';
import { colors, typography } from '@sopt-mds/design-tokens';

export const StLockedTarget = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const StLockedRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  & > svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    color: ${colors.base.gray10};
  }
`;

export const StLockedLabel = styled.span`
  ${typography.title5}
  color: ${colors.base.gray200};
`;

export const StLockedValue = styled.span`
  ${typography.body2}
  line-height: 1.6;
  color: ${colors.base.gray100};
`;

export const StLockedCaption = styled.p`
  ${typography.label4}
  color: ${colors.base.gray200};
`;
