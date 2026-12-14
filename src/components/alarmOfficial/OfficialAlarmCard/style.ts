import styled from '@emotion/styled';
import { colors } from '@sopt-makers/colors';
import { fontsObject } from '@sopt-makers/fonts';

import { NoticeStatus } from '@/services/api/notice';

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

  border: 1px solid ${colors.gray600};
  border-radius: 10px;
  background-color: ${colors.gray900};

  cursor: pointer;
`;

const STATUS_COLOR: Record<NoticeStatus, string> = {
  SCHEDULED: colors.gray100,
  COMPLETED: colors.green400,
  FAILED: colors.red400,
};

export const StStatus = styled.p<{ status: NoticeStatus }>`
  flex-shrink: 0;
  width: 60px;

  ${fontsObject.LABEL_3_14_SB}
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

  ${fontsObject.TITLE_6_16_SB}
  color: ${colors.gray10};
  ${ellipsis}
`;

export const StMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  ${fontsObject.BODY_3_14_R}
  color: ${colors.gray300};
  white-space: nowrap;
  overflow: hidden;
`;

export const StEdited = styled.span`
  ${fontsObject.LABEL_3_14_SB}
`;

export const StContent = styled.p`
  flex: 0 1 300px;
  min-width: 0;
  margin-left: 32px;

  ${fontsObject.BODY_3_14_R}
  color: ${colors.gray100};

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const StReadStatus = styled.div`
  display: flex;
  flex-direction: column;
  flex: 0 1 200px;
  gap: 6px;
  min-width: 0;
  margin-left: 40px;

  color: ${colors.gray300};

  & > p {
    ${ellipsis}
  }
`;

export const StTarget = styled.p`
  ${fontsObject.LABEL_3_14_SB}
`;

export const StRemind = styled.p`
  ${fontsObject.LABEL_4_12_SB}
`;

export const StMoreButton = styled.button`
  display: flex;
  flex-shrink: 0;
  margin-left: auto;

  color: ${colors.gray500};
`;

/* 로딩 스켈레톤 */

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
    strong ? colors.gray700 : colors.gray800};
`;
