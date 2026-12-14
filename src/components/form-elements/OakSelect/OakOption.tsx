import React, { ReactNode } from "react";

import { NativeOption } from "./NativeOption";

export type OakOptionProps = {
  children: ReactNode;
  disabled?: boolean;
  selected?: boolean;
  value?: string;
  asDefault?: boolean;
};
export function OakOption({
  selected,
  disabled,
  value,
  children,
  asDefault,
}: Readonly<OakOptionProps>) {
  return (
    <NativeOption
      $asDefault={asDefault}
      value={value}
      disabled={disabled}
      selected={selected}
      $ph={"spacing-16"}
      $pv={"spacing-8"}
    >
      {children}
    </NativeOption>
  );
}
