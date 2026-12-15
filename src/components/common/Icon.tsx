import React from 'react';
import {
  Files,
  Scissors,
  Minimize2,
  Image,
  FileImage,
  File,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Files,
  Scissors,
  Minimize2,
  Image,
  FileImage,
  File,
};

interface IconProps extends LucideProps {
  name: string;
}

export const Icon: React.FC<IconProps> = ({ name, className = 'w-5 h-5', size, ...props }) => {
  const IconComponent = ICON_MAP[name] || File;
  return <IconComponent className={className} size={size} {...props} />;
};
