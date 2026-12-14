import { useQuery } from 'react-query';

import { getNoticeList, NoticeListResponse } from './index';

export const useGetNoticeList = (generation: number, status: ALARM_STATUS) => {
  return useQuery<NoticeListResponse, Error>(
    ['noticeList', generation, status],
    () => getNoticeList(generation, status),
    { staleTime: 10 * 60 * 1000 },
  );
};
