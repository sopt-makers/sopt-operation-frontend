import styled from '@emotion/styled';
import { colors, typography } from '@sopt-mds/design-tokens';
import { IconArrowUpRight, IconClockOutlined, IconPlus } from '@sopt-mds/icons';
import { FloatingButton } from '@sopt-mds/ui';
import { useState } from 'react';

import CreateNoticeModal from '@/components/alarmAdmin/alarmOfficial/CreateNoticeModal';
import NoticeList from '@/components/alarmAdmin/alarmOfficial/NoticeList';
import { useUnauthorizedStatus } from '@/hooks/useUnauthorizedStatus';
import { NoticeSendType } from '@/services/api/notice';
import zIndex from '@/utils/zIndex';

const SEND_TYPE_OPTIONS = [
  { value: 'INSTANT', label: '즉시 발송', Icon: IconArrowUpRight },
  { value: 'RESERVED', label: '예약 발송', Icon: IconClockOutlined },
] as const;

function AlarmOfficialPage() {
  useUnauthorizedStatus('MAKERS');

  const [isSendTypeMenuOpen, setIsSendTypeMenuOpen] = useState(false);
  const [selectedSendType, setSelectedSendType] =
    useState<NoticeSendType | null>(null);

  const handleClickSendType = (sendType: NoticeSendType) => {
    setIsSendTypeMenuOpen(false);
    setSelectedSendType(sendType);
  };

  return (
    <>
      <NoticeList />

      {isSendTypeMenuOpen && (
        <StBackground onClick={() => setIsSendTypeMenuOpen(false)} />
      )}
      <StFloatingWrapper>
        {isSendTypeMenuOpen && (
          <StSendTypeMenu>
            {SEND_TYPE_OPTIONS.map(({ value, label, Icon }) => (
              <li key={value}>
                <StSendTypeButton
                  type="button"
                  onClick={() => handleClickSendType(value)}>
                  <StIcon>
                    <Icon />
                  </StIcon>
                  {label}
                </StSendTypeButton>
              </li>
            ))}
          </StSendTypeMenu>
        )}
        <FloatingButton
          icon={<IconPlus />}
          aria-expanded={isSendTypeMenuOpen}
          onClick={() => setIsSendTypeMenuOpen((prev) => !prev)}>
          공지 작성하기
        </FloatingButton>
      </StFloatingWrapper>

      {selectedSendType && (
        <CreateNoticeModal
          sendType={selectedSendType}
          onClose={() => setSelectedSendType(null)}
        />
      )}
    </>
  );
}

export default AlarmOfficialPage;

const StBackground = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${zIndex.helper};
`;

const StFloatingWrapper = styled.div`
  position: fixed;
  right: 66px;
  bottom: 60px;
  z-index: ${zIndex.floating};

  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
`;

const StSendTypeMenu = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 160px;
  padding: 6px;

  border-radius: 18px;
  background-color: ${colors.base.gray10};
  box-shadow: 0 6px 20px 0 rgba(0, 0, 0, 0.35);
`;

const StSendTypeButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 56px;
  padding: 16px 26px;

  border-radius: 12px;
  background-color: ${colors.base.gray10};

  font-family: inherit;
  ${typography.label1}
  font-weight: ${typography.weight.bold};
  color: ${colors.base.gray950};

  &:hover {
    background-color: ${colors.base.gray100};
  }
`;

const StIcon = styled.span`
  display: flex;
  width: 24px;
  height: 24px;

  & > svg {
    width: 24px;
    height: 24px;
  }
`;
