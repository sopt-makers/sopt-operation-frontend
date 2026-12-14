import styled from '@emotion/styled';
import { colors, typography } from '@sopt-mds/design-tokens';

import { NoticeStatus } from '@/services/api/notice';
import zIndex from '@/utils/zIndex';

const ellipsis = `
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const StCard = styled.li`
  display: flex;
  align-items: center;
  width: 100%;
  height: 96px;
  padding: 0 33px 0 32px;

  border: 1px solid ${colors.base.gray600};
  border-radius: 10px;
  background-color: ${colors.base.gray900};

  cursor: pointer;
`;

const STATUS_COLOR: Record<NoticeStatus, string> = {
  SCHEDULED: colors.base.gray100,
  COMPLETED: colors.base.green400,
  FAILED: colors.base.red400,
};

export const StStatus = styled.p<{ status: NoticeStatus }>`
  flex-shrink: 0;
  width: 60px;

  ${typography.label3}
  color: ${({ status }) => STATUS_COLOR[status]};
`;

export const StInfo = styled.div`
  display: flex;
  flex-direction: column;
  flex: 0 1 330px;
  gap: 6px;
  min-width: 0;
  margin-left: 24px;
`;

export const StTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 295px;

  & > span {
    flex-shrink: 0;
  }
`;

export const StTitle = styled.p`
  flex: 1;
  min-width: 0;

  ${typography.title5}
  color: ${colors.base.gray10};
  ${ellipsis}
`;

export const StMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  ${typography.body2}
  color: ${colors.base.gray300};
  white-space: nowrap;
  overflow: hidden;
`;

export const StEdited = styled.span`
  ${typography.label3}
`;

export const StContent = styled.p`
  flex: 0 1 300px;
  min-width: 0;
  margin-left: 32px;

  ${typography.body2}
  color: ${colors.base.gray100};

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const StAside = styled.div`
  display: flex;
  flex-direction: column;
  flex: 0 1 200px;
  gap: 6px;
  min-width: 0;
  margin-left: 40px;

  color: ${colors.base.gray300};

  & > p {
    ${ellipsis}
  }
`;

export const StAsideMain = styled.p`
  ${typography.label3}
`;

export const StAsideSub = styled.p`
  ${typography.label4}
`;

export const StMoreWrapper = styled.div`
  position: relative;
  flex-shrink: 0;
  margin-left: auto;
`;

export const StMoreButton = styled.button`
  display: flex;
  color: ${colors.base.gray500};
`;

export const StMenu = styled.ul`
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  z-index: ${zIndex.dropdown};

  width: 160px;
  padding: 6px 0;

  border: 1px solid ${colors.base.gray600};
  border-radius: 8px;
  background-color: ${colors.base.gray800};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
`;

export const StMenuItem = styled.button<{ danger?: boolean }>`
  width: 100%;
  padding: 10px 16px;

  text-align: left;
  font-family: inherit;
  ${typography.body2}
  font-weight: 500;
  color: ${({ danger }) => (danger ? colors.base.red400 : colors.base.gray30)};

  &:hover {
    background-color: ${colors.base.gray700};
  }
`;

export const StSkeletonCard = styled(StCard)`
  cursor: default;
`;

export const StSkeletonColumn = styled.div<{ width: number; offset?: number }>`
  display: flex;
  flex-direction: column;
  flex: 0 1 ${({ width }) => width}px;
  gap: 10px;
  min-width: 0;
  margin-left: ${({ offset = 0 }) => offset}px;
`;

export const StBar = styled.div<{
  width: number;
  height?: number;
  strong?: boolean;
}>`
  width: 100%;
  max-width: ${({ width }) => width}px;
  height: ${({ height = 12 }) => height}px;
  border-radius: 4px;
  background-color: ${({ strong }) =>
    strong ? colors.base.gray700 : colors.base.gray800};
`;
