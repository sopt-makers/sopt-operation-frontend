import {
  IcAlarmMenu,
  IcApplicationMenu,
  IcAttendanceMenu,
  IcBannerMenu,
  IcOrgMenu,
} from '@/assets/icons';
import { EXTERNAL_URL, PATH } from '@/constants/path';

export const GENERATION_INFO = [
  { generation: '39', slogan: 'PLAY' },
  // eslint-disable-next-line prettier/prettier
  { generation: '38', slogan: 'LET\'S' },
  { generation: '37', slogan: 'DIVE' },
  { generation: '36', slogan: 'AT' },
  {
    generation: '35',
    slogan: 'AND',
  },
  {
    generation: '34',
    slogan: 'NOW',
  },
  {
    generation: '33',
    slogan: 'DO',
  },
  {
    generation: '32',
    slogan: 'GO',
  },
];

export const MENU_LIST = [
  {
    title: '출석 관리',
    MenuIcon: IcAttendanceMenu,
    subMenu: ['출석 세션', '출석 총점'],
    path: [PATH.ATTENDANCE_SESSION, PATH.ATTENDANCE_TOTAL_SCORE],
  },
  {
    title: '공홈 관리',
    MenuIcon: IcOrgMenu,
    subMenu: ['공식홈페이지'],
    path: [PATH.ORG_ADMIN],
  },
  {
    title: '알림 관리',
    MenuIcon: IcAlarmMenu,
    subMenu: ['공식 공지', '일반 알림'],
    path: [PATH.ALARM_OFFICIAL, PATH.ALARM_GENERAL],
  },
  {
    title: '배너 관리',
    MenuIcon: IcBannerMenu,
    path: [PATH.BANNER_ADMIN],
  },
  {
    title: '지원서 관리',
    MenuIcon: IcApplicationMenu,
    path: [EXTERNAL_URL.MAKERS_APPLICATION, EXTERNAL_URL.SOPT_APPLICATION],
  },
];
