import styled from "styled-components";

import { NativeOptGroup } from "./NativeOptGroup";

import { OakDropShadowToken } from "@/styles";
import { parseColor } from "@/styles/helpers/parseColor";
import { parseDropShadow } from "@/styles/helpers/parseDropShadow";
import { parseSpacing } from "@/styles/helpers/parseSpacing";
import { paddingStyle, PaddingStyleProps } from "@/styles/utils/spacingStyle";
import { parseBorderRadius } from "@/styles/helpers/parseBorderRadius";
import {
  parseFontSize,
  parseFontWeight,
} from "@/styles/helpers/parseTypography";
import { colorStyle, ColorStyleProps } from "@/styles/utils/colorStyle";

export const NativeOption = styled("option")<
  PaddingStyleProps &
    ColorStyleProps & {
      $focusRingDropShadows?: OakDropShadowToken[];
      $asDefault?: boolean;
    }
>`
  cursor: pointer;
  border: none;
  color: ${parseColor("text-primary")};
  outline: none;
  font: ${(props) =>
    parseFontSize(props.$asDefault ? "body-2" : "body-2-bold")};
  font-weight: ${(props) =>
    parseFontWeight(props.$asDefault ? "body-2" : "body-2-bold")};
  border-radius: ${parseBorderRadius("border-radius-xs")};

  &:checked:not(:disabled) {
    background: ${parseColor("bg-inverted")};
    color: ${parseColor("text-inverted")};
  }

  &:focus-visible {
    box-shadow: ${(props) =>
      props.$focusRingDropShadows
        ?.map((dropShadow) => {
          const shadow = parseDropShadow(dropShadow);
          return shadow && shadow !== "none" ? shadow : `inset ${shadow}`;
        })
        .join(",") ?? "none"};
  }

  &:disabled {
    background: ${parseColor("bg-neutral-stronger")};
    color: ${parseColor("text-subdued")};
    cursor: not-allowed;
  }

  &:active:not(:disabled):not(:checked) {
    background: initial;
  }

  &::checkmark {
    display: none;
  }

  ${NativeOptGroup} & {
    padding-left: ${parseSpacing("spacing-32")};
  }

  ${paddingStyle};
  ${colorStyle};
`;
