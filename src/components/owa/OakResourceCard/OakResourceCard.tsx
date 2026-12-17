import React, { useContext } from "react";
import styled from "styled-components";

import { RadioContext } from "@/components/form-elements/OakRadioGroup";
import {
  BaseCheckBoxProps,
  InternalCheckBoxHoverFocus,
} from "@/components/internal-components/InternalCheckBox/InternalCheckBox";
import { InternalCheckBoxWrapper } from "@/components/internal-components/InternalCheckBoxWrapper";
import { InternalRadio } from "@/components/internal-components/InternalRadio/InternalRadio";
import { InternalRadioWrapper } from "@/components/internal-components/InternalRadioWrapper";
import { OakIcon } from "@/components/images-and-icons/OakIcon";
import { OakBox } from "@/components/layout-and-structure/OakBox";
import { OakFlex } from "@/components/layout-and-structure/OakFlex";
import { parseDropShadow } from "@/styles";
import { parseColor } from "@/styles/helpers/parseColor";
import { IconName } from "@/image-map";
import { OakTagFunctional } from "@/components/messaging-and-feedback/OakTagFunctional";
import { OakLI, OakUL } from "@/components/typography";

const SingleIcon = ({ iconName }: { iconName: IconName }) => {
  return (
    <OakFlex
      $background={"bg-decorative5-main"}
      $pa={"spacing-12"}
      $alignItems={"center"}
      $alignSelf={"stretch"}
    >
      <OakIcon
        iconName={iconName}
        $width={"spacing-48"}
        $height={"spacing-48"}
      />
    </OakFlex>
  );
};

const MultipleIcons = ({ iconName }: { iconName: IconName[] }) => {
  return (
    <OakFlex
      $background={"bg-decorative5-main"}
      $pa={"spacing-12"}
      $alignItems={"center"}
      $flexDirection={"column"}
      $gap={"spacing-16"}
      $justifyContent={"center"}
    >
      {iconName.map((name, index) => (
        <OakFlex
          key={`${name}-${index}`}
          $position={"relative"}
          $alignContent={"center"}
          $alignItems={"center"}
          $justifyContent={"center"}
        >
          <OakIcon
            iconName={name}
            $width={"spacing-40"}
            $height={"spacing-40"}
            $mr={index < iconName.length - 1 ? "spacing-8" : "spacing-0"}
          />
        </OakFlex>
      ))}
    </OakFlex>
  );
};

export type OakResourceCardProps = BaseCheckBoxProps & {
  /**
   * The primary title content for the resource.
   */
  title: string;
  /**
   * Optional subheading which can be used to show file sizes.
   */
  subheading?: string;
  /**
   * The file format(s) or description shown beneath the title.
   */
  description: string | string[];
  /**
   * The icon used to represent the resource type.
   */
  iconName: IconName | IconName[];
  /**
   * Whether to show the selection control (checkbox or radio button).
   *
   * @default true
   */
  showSelectionControl?: boolean;
  /**
   * If true, renders the selection control as a radio button instead of a checkbox.
   *
   * @default false
   */
  isRadio?: boolean;
  /**
   * If true, adds an informational `Editable` tag to the resource card.
   *
   * @default false
   */
  isEditable?: boolean;
};

const LabelContainer = styled("label")<{
  $showSelectionControl?: boolean;
}>`
  flex: 1;
  cursor: ${(props) => (props.$showSelectionControl ? "pointer" : "default")};
  display: flex;

  &:has(input:disabled) {
    cursor: default;
    #resource-card-title {
      text-decoration: none;
    }
  }
`;

const Container = styled(OakFlex)<{
  $showSelectionControl?: boolean;
}>`
  &:has(input:focus-visible) {
    box-shadow:
      ${parseDropShadow("drop-shadow-centered-lemon")},
      ${parseDropShadow("drop-shadow-centered-grey")};
  }

  @media (hover: hover) {
    &:hover:not(:has(input:disabled), :active) {
      background: ${(props) =>
        props.$showSelectionControl
          ? parseColor("bg-btn-secondary-hover")
          : parseColor("bg-primary")};
      #resource-card-title {
        text-decoration: ${(props) =>
          props.$showSelectionControl ? "underline" : "none"};
      }
    }

    &:hover:active:not(:has(input:disabled)) {
      #resource-card-title {
        text-decoration: ${(props) =>
          props.$showSelectionControl ? "underline" : "none"};
      }
    }
  }
`;

/**
 * Resource cards present a downloadable/shareable resource with metadata and a selectable control.
 * This component has been renamed from OakDownloadCard.
 * ## Usage
 * Use this component when users need to select one or more downloadable/shareable resources,
 * such as lesson plans, slide decks, or worksheets.
 * Design document: <https://www.figma.com/design/YcWQMMhHPVVmc47cHHEEAl/Oak-Design-Kit?node-id=14795-5603>\
 * Updated with new standards: <https://www.figma.com/design/xIIH1NUk2IHKxgh5BW5gOd/Test-Oak-Component-Standards?node-id=66-905&p=f&m=dev>
 */
export const OakResourceCard = (props: OakResourceCardProps) => {
  const radioContext = useContext(RadioContext);
  const {
    title,
    subheading,
    description,
    iconName,
    value,
    disabled = false,
    defaultChecked,
    checked,
    onChange,
    onFocus,
    onBlur,
    onHovered,
    showSelectionControl = true,
    isRadio = false,
    "data-testid": dataTestId,
    isEditable = false,
    ...rest
  } = props;

  const checkboxSize = "spacing-24";
  const checkedBorderColor = "border-primary";
  const disabledColor = "text-disabled";

  const currentCheckedBackgroundFill = disabled
    ? disabledColor
    : checkedBorderColor;
  const currentCheckedBorderColor = disabled
    ? disabledColor
    : checkedBorderColor;
  const anyDisabled = disabled || radioContext.disabled;
  const isChecked = value === radioContext.currentValue;
  const radioChecked = checked ?? isChecked;

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    radioContext.onValueUpdated?.(event);
    onChange?.(event);
  };

  const isMultipleIcon = Array.isArray(iconName);

  return (
    <Container
      data-testid={dataTestId}
      $background={"bg-primary"}
      $ba={"border-solid-m"}
      $borderRadius={"border-radius-s"}
      $overflow={"hidden"}
      $showSelectionControl={showSelectionControl}
      $color={"text-primary"}
      $width={"100%"}
    >
      <LabelContainer $showSelectionControl={showSelectionControl}>
        <OakFlex $alignItems={"stretch"} $flexGrow={1}>
          {isMultipleIcon ? (
            <MultipleIcons iconName={iconName} />
          ) : (
            <SingleIcon iconName={iconName} />
          )}
          <OakFlex
            $flexGrow={1}
            $flexDirection={"column"}
            $justifyContent={"center"}
            $gap="spacing-4"
            $pv="spacing-12"
            $ph="spacing-16"
          >
            <OakBox id="resource-card-title" $font={"body-2-bold"}>
              {title}
            </OakBox>
            {subheading && (
              <OakBox $font={"body-3"} $color={"text-subdued"}>
                {subheading}
              </OakBox>
            )}
            <OakFlex $alignItems={"center"} $gap={"spacing-8"}>
              <OakBox $font={"body-3"} $color={"text-subdued"}>
                {Array.isArray(description) ? (
                  <OakUL $pl="spacing-20">
                    {description.map((item) => (
                      <OakLI key={item}>{item}</OakLI>
                    ))}
                  </OakUL>
                ) : (
                  description
                )}
              </OakBox>
              {isEditable && (
                <OakTagFunctional
                  $alignSelf={"flex-end"}
                  $font={"heading-light-7"}
                  label="Editable"
                  $background={"bg-decorative2-main"}
                />
              )}
            </OakFlex>
          </OakFlex>
        </OakFlex>
        <OakFlex>
          <OakFlex $alignItems={"center"} $pr={"spacing-16"}>
            {showSelectionControl && isRadio && (
              <InternalRadioWrapper
                checked={isChecked}
                size={checkboxSize}
                disabled={anyDisabled}
                radioBorderColor={checkedBorderColor}
                internalRadio={
                  <InternalRadio
                    {...rest}
                    id={props.id}
                    name={props.name ?? radioContext.name}
                    value={value}
                    disabled={anyDisabled}
                    onHovered={onHovered}
                    onChange={handleRadioChange}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    defaultChecked={defaultChecked}
                    checked={radioChecked}
                  />
                }
              />
            )}
            {showSelectionControl && !isRadio && (
              <InternalCheckBoxWrapper
                size={checkboxSize}
                internalCheckbox={
                  <InternalCheckBoxHoverFocus
                    name={radioContext.name}
                    value={value}
                    $width={checkboxSize}
                    $height={checkboxSize}
                    $ba={"border-solid-m"}
                    $borderRadius={"border-radius-xs"}
                    $borderColor={"text-primary"}
                    $checkedBackground={currentCheckedBackgroundFill}
                    $checkedBorderColor={currentCheckedBorderColor}
                    $uncheckedBorderColor={"border-neutral"}
                    $hoverBorderRadius={"border-radius-xs"}
                    onHovered={onHovered}
                    onChange={onChange}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    defaultChecked={defaultChecked}
                    checked={checked}
                    disabled={anyDisabled}
                    {...rest}
                  />
                }
                iconPadding={"spacing-0"}
              />
            )}
          </OakFlex>
        </OakFlex>
      </LabelContainer>
    </Container>
  );
};
