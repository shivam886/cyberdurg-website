import React from 'react';
import {
  BadgeCheck,
  Cloud,
  Code2,
  Cpu,
  Crosshair,
  Database,
  FileCode2,
  GraduationCap,
  ListChecks,
  Network,
  Scale,
  Shield,
  ShieldAlert,
  Smartphone,
  UserCheck,
  Wifi,
} from 'lucide-react';

export const ServiceIcon: React.FC<{ name: string; size?: number }> = ({ name, size = 20 }) => {
  switch (name) {
    case 'Crosshair': return <Crosshair size={size} />;
    case 'Code2': return <Code2 size={size} />;
    case 'Cpu': return <Cpu size={size} />;
    case 'FileCode2': return <FileCode2 size={size} />;
    case 'BadgeCheck': return <BadgeCheck size={size} />;
    case 'Cloud': return <Cloud size={size} />;
    case 'ListChecks': return <ListChecks size={size} />;
    case 'Network': return <Network size={size} />;
    case 'UserCheck': return <UserCheck size={size} />;
    case 'Scale': return <Scale size={size} />;
    case 'Smartphone': return <Smartphone size={size} />;
    case 'ShieldAlert': return <ShieldAlert size={size} />;
    case 'Database': return <Database size={size} />;
    case 'Wifi': return <Wifi size={size} />;
    case 'GraduationCap': return <GraduationCap size={size} />;
    default: return <Shield size={size} />;
  }
};
