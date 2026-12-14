import { StBar, StSkeletonCard, StSkeletonColumn } from './style';

function OfficialAlarmCardSkeleton() {
  return (
    <StSkeletonCard aria-hidden>
      <StSkeletonColumn width={60}>
        <StBar width={56} height={14} strong />
      </StSkeletonColumn>
      <StSkeletonColumn width={330} offset={24}>
        <StBar width={295} height={16} strong />
        <StBar width={164} />
      </StSkeletonColumn>
      <StSkeletonColumn width={300} offset={32}>
        <StBar width={300} />
        <StBar width={220} />
      </StSkeletonColumn>
      <StSkeletonColumn width={200} offset={40}>
        <StBar width={200} />
      </StSkeletonColumn>
    </StSkeletonCard>
  );
}

export default OfficialAlarmCardSkeleton;
