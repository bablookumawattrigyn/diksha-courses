import React from 'react';
import './Skeleton.scss';

export interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string;
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
  animation?: 'pulse' | 'wave' | 'none';
}

const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = '1em',
  borderRadius,
  className = '',
  variant = 'text',
  animation = 'pulse',
}) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'circular':
        return 'skeleton--circular';
      case 'rectangular':
        return 'skeleton--rectangular';
      case 'rounded':
        return 'skeleton--rounded';
      default:
        return 'skeleton--text';
    }
  };

  const getAnimationClass = () => {
    switch (animation) {
      case 'wave':
        return 'skeleton--wave';
      case 'none':
        return '';
      default:
        return 'skeleton--pulse';
    }
  };

  const style: React.CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
    borderRadius: borderRadius,
  };

  return (
    <span
      className={`skeleton ${getVariantClass()} ${getAnimationClass()} ${className}`}
      style={style}
    />
  );
};

export default Skeleton;
