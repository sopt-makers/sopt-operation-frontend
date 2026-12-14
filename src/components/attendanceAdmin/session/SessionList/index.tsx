import { Tabs } from '@sopt-mds/ui';
import dayjs from 'dayjs';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useRecoilValue } from 'recoil';

import IcDate from '@/assets/icons/IcDate.svg';
import IcMore from '@/assets/icons/IcMore.svg';
import IcPlace from '@/assets/icons/IcPlace.svg';
import Chip from '@/components/common/Chip';
import ListWrapper from '@/components/common/ListWrapper';
import Loading from '@/components/common/Loading';
import { PATH } from '@/constants/path';
import { currentGenerationState } from '@/recoil/atom';
import { deleteSession } from '@/services/api/lecture';
import { useGetSessionList } from '@/services/api/lecture/query';
import { allPartTranslator, partList } from '@/utils/translator';

import { StActionButton, StListHeader, StListItem } from './style';

function SessionList() {
  const router = useRouter();

  const [selectedPart, setSelectedPart] = useState<PART>('ALL');
  const [lectureData, setLectureData] = useState<LectureList[]>([]);
  const currentGeneration = useRecoilValue(currentGenerationState);
  const [activeDropdownId, setActiveDropdownId] = useState<number | null>(null);

  const {
    data,
    isLoading,
    isError,
    error,
    refetch: refetchSession,
  } = useGetSessionList(parseInt(currentGeneration), selectedPart);

  useEffect(() => {
    if (data && 'lectures' in data) {
      setLectureData(data.lectures);
    }
    if (isError) {
      alert(error);
    }
  }, [data, error, isError, router]);

  const handleManageClick = (lectureId: number): void => {
    router.push(PATH.ATTENDANCE_SESSION_DETAIL(lectureId));
  };

  const onChangePart = (part: PART): void => {
    setSelectedPart(part);
  };

  const toggleDropdown = (e: React.MouseEvent, lectureId: number): void => {
    e.stopPropagation();
    if (activeDropdownId === lectureId) {
      setActiveDropdownId(null);
    } else {
      setActiveDropdownId(lectureId);
    }
  };

  const handleDeleteSession = (
    e: React.MouseEvent<HTMLDivElement>,
    lectureId: number,
  ): void => {
    e.stopPropagation();
    const isConfirmed = confirm(
      '세션을 삭제하면 복구할 수 없습니다.\n정말 삭제할까요?',
    );
    if (isConfirmed) {
      deleteSession(lectureId);
      refetchSession();
      alert('세션이 삭제되었어요');
    }
  };

  return (
    <>
      <StListHeader>
        <h1>출석 세션</h1>
        <Tabs<PART>
          value={selectedPart}
          onValueChange={onChangePart}
          size="medium"
          variant="hug">
          <Tabs.List>
            {partList.map((part) => (
              <Tabs.Trigger key={part} value={part}>
                {allPartTranslator[part]}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs>
        <p>총 {lectureData.length}개</p>
      </StListHeader>
      <ListWrapper>
        {lectureData?.map((lecture) => {
          const {
            lectureId,
            partValue,
            attributeName,
            name,
            startDate,
            endDate,
            attendances,
            place,
          } = lecture;
          const { attendance, tardy, absent, unknown } = attendances;
          const part = allPartTranslator[partValue] || partValue;
          const formattedStartDate = dayjs(startDate).format(
            'YYYY년 MM월 DD일 HH:mm',
          );
          const formattedEndDate = dayjs(endDate).format('HH:mm');

          return (
            <StListItem
              key={lectureId}
              onClick={() => handleManageClick(lectureId)}>
              <div>
                <div className="left-top">
                  <p>{name}</p>
                  <Chip text={part} />
                  <Chip text={attributeName} />
                </div>
                <div className="left-bottom">
                  <p>
                    출석<span>{attendance}</span>
                  </p>
                  <p>
                    지각<span>{tardy}</span>
                  </p>
                  <p>
                    결석<span>{absent}</span>
                  </p>
                  <p>
                    미정<span>{unknown}</span>
                  </p>
                </div>
              </div>
              <div className="right">
                <div>
                  <p>
                    <IcDate />
                    {formattedStartDate} - {formattedEndDate}
                  </p>
                  <p>
                    <IcPlace />
                    {place}
                  </p>
                </div>
                <div>
                  <StActionButton onClick={(e) => toggleDropdown(e, lectureId)}>
                    <IcMore />
                  </StActionButton>
                  {activeDropdownId === lectureId && (
                    <div
                      className="delete_dropdown"
                      onClick={(e) => handleDeleteSession(e, lectureId)}>
                      <p>삭제하기</p>
                    </div>
                  )}
                </div>
              </div>
            </StListItem>
          );
        })}
      </ListWrapper>
      {isLoading && <Loading />}
    </>
  );
}

export default SessionList;
