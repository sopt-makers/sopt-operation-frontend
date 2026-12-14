import { NoticeSummary, NoticeTargetPart } from '@/services/api/notice';

const TARGET_PART_LABEL: Record<NoticeTargetPart, string> = {
  ALL: '전체',
  PLAN: '기획',
  DESIGN: '디자인',
  WEB: '웹',
  ANDROID: '안드로이드',
  iOS: 'iOS',
  SERVER: '서버',
  UNDEFINED: '없음',
};

const TARGET_TYPE_LABEL: Record<Exclude<TARGET_TYPE, 'ACTIVE'>, string> = {
  ALL: '전체',
  CSV: 'CSV',
};

export const getTargetLabel = ({
  targetType,
  targetPart,
}: Pick<NoticeSummary, 'targetType' | 'targetPart'>) => {
  if (targetType !== 'ACTIVE') return TARGET_TYPE_LABEL[targetType];
  return TARGET_PART_LABEL[targetPart ?? 'ALL'];
};
