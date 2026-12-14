import styled from '@emotion/styled';
import { colors, typography } from '@sopt-mds/design-tokens';

export const StMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const StMetaDate = styled.span`
  ${typography.label4}
  color: ${colors.base.gray200};
`;

export const StUpdatedAt = styled.span`
  ${typography.label4}
  color: ${colors.base.gray300};
`;

export const StImages = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  & > li {
    width: 68px;
    height: 68px;

    border-radius: 8px;
    background-color: ${colors.base.gray700};
    overflow: hidden;
  }

  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;
