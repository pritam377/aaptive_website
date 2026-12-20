import React from 'react';
import {
  BarChart3,
  Box,
  BrainCircuit,
  Cpu,
  Factory,
  Gauge,
  GitBranch,
  Layers,
} from 'lucide-react';

export type IconKey =
  | 'Box'
  | 'BarChart3'
  | 'GitBranch'
  | 'Cpu'
  | 'Factory'
  | 'BrainCircuit'
  | 'Layers'
  | 'Gauge';

interface ServiceIconProps {
  name: IconKey;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({
  name,
  className = 'w-5 h-5',
}) => {
  switch (name) {
    case 'Box':
      return <Box className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'BarChart3':
      return <BarChart3 className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'GitBranch':
      return <GitBranch className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Cpu':
      return <Cpu className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Factory':
      return <Factory className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'BrainCircuit':
      return <BrainCircuit className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Layers':
      return <Layers className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Gauge':
      return <Gauge className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
};
