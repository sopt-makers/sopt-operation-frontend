import styled from '@emotion/styled';
import { colors } from '@sopt-makers/colors';
import { fontsObject } from '@sopt-makers/fonts';

export const StTitleSection = styled.header`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 20px;
`;

export const StTitle = styled.h1`
  ${fontsObject.TITLE_1_32_SB}
  color: ${colors.gray10};
`;

export const StDescription = styled.p`
  ${fontsObject.BODY_3_14_R}
  color: ${colors.gray300};
`;

export const StTabRow = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 16px;
`;

export const StTabs = styled.div`
  flex: 1;
  min-width: 0;
`;

export const StAction = styled.div`
  flex-shrink: 0;
`;

export const StTotalCount = styled.p`
  ${fontsObject.BODY_3_14_M}
  color: ${colors.gray300};
`;
