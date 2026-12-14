export const PATH = {
  LOGIN: '/',
  ATTENDANCE_SESSION: '/attendanceAdmin/session',
  ATTENDANCE_SESSION_DETAIL: (lectureId: number | string) =>
    `/attendanceAdmin/session/${lectureId}`,
  ATTENDANCE_TOTAL_SCORE: '/attendanceAdmin/totalScore',
  ORG_ADMIN: '/org/org-admin',
  ALARM_OFFICIAL: '/alarmAdmin/official',
  ALARM_GENERAL: '/alarmAdmin/general',
  BANNER_ADMIN: '/bannerAdmin',
} as const;

export const EXTERNAL_URL = {
  MAKERS_APPLICATION: 'https://recruiting-admin.sopt.org/',
  SOPT_APPLICATION: 'https://recruit-admin.sopt.org/',
} as const;
