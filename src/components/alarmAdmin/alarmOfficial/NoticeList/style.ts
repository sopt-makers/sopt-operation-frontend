import styled from '@emotion/styled';
import { colors, typography } from '@sopt-mds/design-tokens';

export const StList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  padding-bottom: 120px;
`;

export const StEmpty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 160px 0;
`;

export const StEmptyDescription = styled.p`
  ${typography.body2}
  color: ${colors.base.gray300};
`;

export const StEmptyTitle = styled.p`
  ${typography.title5}
  color: ${colors.base.gray30};
`;
