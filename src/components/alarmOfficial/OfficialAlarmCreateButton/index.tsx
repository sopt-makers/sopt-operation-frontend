import { IconArrowUpRight, IconClock } from '@sopt-makers/icons';
import { IconPlus } from '@sopt-mds/icons';
import { FloatingButton } from '@sopt-mds/ui';
import { useState } from 'react';

import { NoticeSendType } from '@/services/api/notice';

import {
  StBackground,
  StFloatingWrapper,
  StIcon,
  StSendTypeButton,
  StSendTypeMenu,
} from './style';

interface Props {
  onSelect: (sendType: NoticeSendType) => void;
}

const SEND_TYPE_OPTIONS = [
  { value: 'INSTANT', label: '즉시 발송', Icon: IconArrowUpRight },
  { value: 'RESERVED', label: '예약 발송', Icon: IconClock },
] as const;

function OfficialAlarmCreateButton({ onSelect }: Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSelect = (sendType: NoticeSendType) => {
    setIsMenuOpen(false);
    onSelect(sendType);
  };

  return (
    <>
      {isMenuOpen && <StBackground onClick={() => setIsMenuOpen(false)} />}
      <StFloatingWrapper>
        {isMenuOpen && (
          <StSendTypeMenu>
            {SEND_TYPE_OPTIONS.map(({ value, label, Icon }) => (
              <li key={value}>
                <StSendTypeButton
                  type="button"
                  onClick={() => handleSelect(value)}>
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
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}>
          공지 작성하기
        </FloatingButton>
      </StFloatingWrapper>
    </>
  );
}

export default OfficialAlarmCreateButton;
