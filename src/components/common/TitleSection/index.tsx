import { Tabs } from '@sopt-mds/ui';
import { ReactNode } from 'react';

import {
  StAction,
  StDescription,
  StTabRow,
  StTabs,
  StTitle,
  StTitleSection,
  StTotalCount,
} from './style';

export interface TabItem<T extends string> {
  value: T;
  label: string;
  tag?: string;
}

interface Props<T extends string> {
  title: string;
  description?: string;
  tabs?: {
    items: TabItem<T>[];
    value: T;
    onChange: (value: T) => void;
  };
  action?: ReactNode;
  totalCount?: string;
}

function TitleSection<T extends string>(props: Props<T>) {
  const { title, description, tabs, action, totalCount } = props;

  return (
    <StTitleSection>
      <StTitle>{title}</StTitle>
      {description && <StDescription>{description}</StDescription>}
      {(tabs || action) && (
        <StTabRow>
          <StTabs>
            {tabs && (
              <Tabs<T>
                value={tabs.value}
                onValueChange={tabs.onChange}
                size="medium"
                variant="hug">
                <Tabs.List divider={false}>
                  {tabs.items.map(({ value, label, tag }) => (
                    <Tabs.Trigger key={value} value={value} tag={tag}>
                      {label}
                    </Tabs.Trigger>
                  ))}
                </Tabs.List>
              </Tabs>
            )}
          </StTabs>
          {action && <StAction>{action}</StAction>}
        </StTabRow>
      )}
      {totalCount && <StTotalCount>{totalCount}</StTotalCount>}
    </StTitleSection>
  );
}

export default TitleSection;
