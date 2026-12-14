import { useQuery } from 'react-query';

import {
  getNoticeDetail,
  getNoticeList,
  getNoticeTargetCount,
  NoticeDetail,
  NoticeListResponse,
  NoticeTargetPart,
} from './index';

export const useGetNoticeList = (generation: number, status: ALARM_STATUS) => {
  return useQuery<NoticeListResponse, Error>(
    ['noticeList', generation, status],
    () => getNoticeList(generation, status),
    { staleTime: 10 * 60 * 1000 },
  );
};

export const useGetNoticeTargetCount = (
  targetType: TARGET_TYPE,
  part?: NoticeTargetPart,
) => {
  return useQuery(
    ['noticeTargetCount', targetType, part],
    () => getNoticeTargetCount(targetType as Exclude<TARGET_TYPE, 'CSV'>, part),
    { enabled: targetType === 'ALL' || (targetType === 'ACTIVE' && !!part) },
  );
};

export const useGetNoticeDetail = (noticeId: number) => {
  return useQuery<NoticeDetail, Error>(
    ['noticeDetail', noticeId],
    () => getNoticeDetail(noticeId),
    { refetchOnReconnect: false },
  );
};
