import React from 'react';
import { Files, Scissors, File, type LucideIcon, type LucideProps } from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Files,
  Scissors,
  File,
};

interface IconProps extends LucideProps {
  name: string;
}

export const Icon: React.FC<IconProps> = ({ name, className = 'w-5 h-5', size, ...props }) => {
  const IconComponent = ICON_MAP[name] || File;
  return <IconComponent className={className} size={size} {...props} />;
};
