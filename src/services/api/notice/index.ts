import axios, { AxiosResponse } from 'axios';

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

export interface NoticeCreateRequest {
  sendType: NoticeSendType;
  title: string;
  content: string;
  targetType: TARGET_TYPE;
  part?: NoticeTargetPart;
  createdGeneration: number;
  targetList?: string[];
  linkType: LINK_TYPE;
  link?: string;
  imageUrls?: string[];
  postDate?: string;
  postTime?: string;
}

export const postNotice = async (request: NoticeCreateRequest) => {
  await client.post('/notices', request);
};

export const getNoticeTargetCount = async (
  targetType: Exclude<TARGET_TYPE, 'CSV'>,
  part?: NoticeTargetPart,
): Promise<number | null> => {
  const query = buildQuery({ targetType, part });

  const { data }: AxiosResponse<{ data: { targetCount: number | null } }> =
    await client.get(`/notices/target-count${query}`);

  return data.data.targetCount;
};

interface NoticeImageUploadUrl {
  uploadUrl: string;
  imageUrl: string;
  contentType: string;
}

export const uploadNoticeImages = async (files: File[]): Promise<string[]> => {
  if (files.length === 0) return [];

  const { data }: AxiosResponse<{ data: { images: NoticeImageUploadUrl[] } }> =
    await client.post('/notices/images/presigned-url', {
      contentTypes: files.map((file) => file.type),
    });

  const { images } = data.data;

  await Promise.all(
    images.map(({ uploadUrl, contentType }, index) =>
      axios.put(uploadUrl, files[index], {
        headers: { 'Content-Type': contentType },
      }),
    ),
  );

  return images.map(({ imageUrl }) => imageUrl);
};

interface NoticeAdmin {
  id: number;
  name: string;
}

export interface NoticeDetail extends NoticeSummary {
  linkType: LINK_TYPE;
  link: string | null;
  images: { url: string; displayOrder: number }[];
  createdBy: NoticeAdmin | null;
  updatedBy: NoticeAdmin | null;
  updatedAt: string;
}

export const getNoticeDetail = async (
  noticeId: number,
): Promise<NoticeDetail> => {
  const { data }: AxiosResponse<{ data: NoticeDetail }> = await client.get(
    `/notices/${noticeId}`,
  );

  return data.data;
};

export interface NoticeUpdateRequest {
  title: string;
  content: string;
  linkType: LINK_TYPE;
  link?: string;
  imageUrls: string[];
  postDate?: string;
  postTime?: string;
}

export const putNotice = async (
  noticeId: number,
  request: NoticeUpdateRequest,
) => {
  await client.put(`/notices/${noticeId}`, request);
};

export const deleteNotice = async (noticeId: number) => {
  await client.delete(`/notices/${noticeId}`);
};

export const postNoticeReminder = async (noticeId: number) => {
  await client.post(`/notices/${noticeId}/reminders`);
};
