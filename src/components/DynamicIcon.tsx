"use client";

import React from "react";
import * as Icons from "lucide-react";
import { LucideProps } from "lucide-react";

interface DynamicIconProps extends LucideProps {
  name: string;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({
  name,
  strokeWidth = 1.85,
  ...props
}) => {
  // @ts-ignore
  const IconComponent = Icons[name] as React.ComponentType<LucideProps>;

  if (!IconComponent) {
    return <Icons.Sparkles strokeWidth={strokeWidth} {...props} />;
  }

  return <IconComponent strokeWidth={strokeWidth} {...props} />;
};
