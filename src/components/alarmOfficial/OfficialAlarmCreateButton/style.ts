import styled from '@emotion/styled';
import { colors } from '@sopt-makers/colors';
import { fontsObject } from '@sopt-makers/fonts';

export const StBackground = styled.div`
  position: fixed;
  inset: 0;
  z-index: 11;
`;

export const StFloatingWrapper = styled.div`
  position: fixed;
  right: 66px;
  bottom: 60px;
  z-index: 12;

  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
`;

export const StSendTypeMenu = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 160px;
  padding: 6px;

  border-radius: 18px;
  background-color: ${colors.gray10};
  box-shadow: 0 6px 20px 0 rgba(0, 0, 0, 0.35);
`;

export const StSendTypeButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 56px;
  padding: 16px 26px;

  border-radius: 12px;
  background-color: ${colors.gray10};

  ${fontsObject.HEADING_6_18_B}
  color: ${colors.black};

  &:hover {
    background-color: ${colors.gray100};
  }
`;

export const StIcon = styled.span`
  display: flex;
  width: 24px;
  height: 24px;

  & > svg {
    width: 24px;
    height: 24px;
  }
`;
