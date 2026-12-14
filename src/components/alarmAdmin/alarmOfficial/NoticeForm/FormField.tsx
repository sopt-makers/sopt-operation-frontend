import { SelectV2 } from '@sopt-makers/ui';
import { ReactNode, useEffect, useState } from 'react';

import {
  selectMenuCSS,
  selectTriggerCSS,
  selectTriggerErrorCSS,
  selectTriggerOpenCSS,
  StField,
  StFieldDescription,
  StFieldError,
  StFieldLabel,
  StFieldLabelGroup,
  StOptional,
  StRequired,
  StSelect,
} from './style';

interface FormFieldProps {
  label: string;
  required?: boolean;
  optional?: boolean;
  description?: string;
  isDescriptionSmall?: boolean;
  errorMessage?: string;
  children: ReactNode;
}

function FormField(props: FormFieldProps) {
  const {
    label,
    required,
    optional,
    description,
    isDescriptionSmall,
    errorMessage,
    children,
  } = props;

  return (
    <StField>
      <StFieldLabelGroup>
        <StFieldLabel>
          {label}
          {required && <StRequired>*</StRequired>}
          {optional && <StOptional>(선택)</StOptional>}
        </StFieldLabel>
        {description && (
          <StFieldDescription isSmall={isDescriptionSmall}>
            {description}
          </StFieldDescription>
        )}
      </StFieldLabelGroup>
      {children}
      {errorMessage && <StFieldError>{errorMessage}</StFieldError>}
    </StField>
  );
}

export default FormField;

interface FormSelectProps<T extends string> {
  options: { label: string; value: T }[];
  defaultValue: T | null;
  placeholder?: string;
  menuWidth: number;
  visibleOptions?: number;
  hasError?: boolean;
  onChange: (value: T) => void;
}

export function FormSelect<T extends string>(props: FormSelectProps<T>) {
  const {
    options,
    defaultValue,
    placeholder,
    menuWidth,
    visibleOptions,
    hasError,
    onChange,
  } = props;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <StSelect data-select-open={isOpen}>
      <SelectV2.Root
        type="text"
        visibleOptions={visibleOptions}
        defaultValue={options.find((option) => option.value === defaultValue)}
        onChange={(selected: T) => onChange(selected)}>
        <SelectV2.Trigger>
          <SelectV2.TriggerContent
            css={[
              selectTriggerCSS,
              hasError && selectTriggerErrorCSS,
              isOpen && selectTriggerOpenCSS,
            ]}
            placeholder={placeholder}
          />
        </SelectV2.Trigger>
        <SelectV2.Menu css={selectMenuCSS(menuWidth)}>
          <MenuOpenObserver onToggle={setIsOpen} />
          {options.map((option) => (
            <SelectV2.MenuItem key={option.value} option={option} />
          ))}
        </SelectV2.Menu>
      </SelectV2.Root>
    </StSelect>
  );
}

function MenuOpenObserver({
  onToggle,
}: {
  onToggle: (isOpen: boolean) => void;
}) {
  useEffect(() => {
    onToggle(true);
    return () => onToggle(false);
  }, [onToggle]);

  return null;
}
