import { ActionButton } from '@sopt-mds/ui';

import { StDescription, StEmpty, StTitle } from './style';

interface Props {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

function OfficialAlarmEmpty(props: Props) {
  const { title = '아직 공식 공지가 없어요', description, onRetry } = props;

  return (
    <StEmpty>
      <StTitle>{title}</StTitle>
      {description && <StDescription>{description}</StDescription>}
      {onRetry && (
        <ActionButton variant="secondary" size="small" onClick={onRetry}>
          다시 불러오기
        </ActionButton>
      )}
    </StEmpty>
  );
}

export default OfficialAlarmEmpty;
