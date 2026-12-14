import { AxiosResponse } from 'axios';

import { client } from '@/services/api/client';
import { buildQuery } from '@/utils';

export type NoticeStatus = 'SCHEDULED' | 'COMPLETED' | 'FAILED';
export type NoticeSendType = 'INSTANT' | 'RESERVED';

export type NoticeTargetPart =
  | 'ALL'
  | 'PLAN'
  | 'DESIGN'
  | 'WEB'
  | 'ANDROID'
  | 'iOS'
  | 'SERVER'
  | 'UNDEFINED';

export interface NoticeSummary {
  id: number;
  title: string;
  content: string;
  status: NoticeStatus;
  sendType: NoticeSendType;
  targetType: TARGET_TYPE;
  targetPart: NoticeTargetPart | null;
  targetGeneration: number | null;
  targetCount: number | null;
  readCount: number | null;
  intendedAt: string;
  sendAt: string | null;
  editedAfterSend: boolean;
  reminderCount: number;
  lastRemindedAt: string | null;
  createdAt: string;
}

export interface NoticeListResponse {
  notices: NoticeSummary[];
  totalCount: number;
}

export const getNoticeList = async (
  generation: number,
  status: ALARM_STATUS,
): Promise<NoticeListResponse> => {
  const query = buildQuery({
    generation: `${generation}`,
    status: status === 'ALL' ? undefined : status,
    page: '0',
    size: '100', // @TODO: 페이지네이션 적용
  });

  const { data }: AxiosResponse<{ data: NoticeListResponse }> =
    await client.get(`/notices${query}`);

  return data.data;
};
