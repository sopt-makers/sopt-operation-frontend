import styled from '@emotion/styled';
import { colors } from '@sopt-makers/colors';
import { fontsObject } from '@sopt-makers/fonts';

export const StEmpty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 160px 0;
`;

export const StTitle = styled.p`
  ${fontsObject.TITLE_6_16_SB}
  color: ${colors.gray30};
`;

export const StDescription = styled.p`
  ${fontsObject.BODY_3_14_R}
  color: ${colors.gray300};
`;
