import styled from '@emotion/styled';
import { colors, typography } from '@sopt-mds/design-tokens';

export const StCsvUploader = styled.div<{
  hasError: boolean;
  isUploaded: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: space-between;

  height: 46px;
  padding: 0 16px;

  border: 1px solid
    ${({ hasError }) => (hasError ? colors.base.red400 : 'transparent')};
  border-radius: 10px;
  background-color: ${colors.base.gray900};

  ${typography.body1}
  color: ${({ isUploaded }) =>
    isUploaded ? colors.base.gray10 : colors.base.gray500};

  & > label {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: space-between;

    height: 100%;

    cursor: pointer;
  }

  & svg {
    width: 20px;
    height: 20px;
  }
`;

export const StRemoveButton = styled.button`
  display: flex;
  color: ${colors.base.gray300};
`;
