import React from 'react';

interface IconProps {
  name: string;
  className?: string;
  'aria-hidden'?: boolean;
}

const Icon: React.FC<IconProps> = ({ name, className, ...props }) => {
  return (
    <span className={`material-symbols-outlined ${className || ''}`} {...props}>
      {name}
    </span>
  );
};

export default Icon;