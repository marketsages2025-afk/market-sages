'use client';

import { motion } from 'motion/react';
import { 
  Rocket, Award, Zap, Heart, Handshake, Clock, Globe, MessageCircle, 
  CheckCircle, Target, TrendingUp, Users, Megaphone, BarChart3, Shield,
  type LucideIcon 
} from 'lucide-react';

interface BgIcon {
  Icon: LucideIcon;
  pos: string;
  size: string;
  color: string;
  anim: { y: number[]; x: number[]; rotate: number[]; scale: number[] };
  duration: number;
  delay: number;
}

const bgIcons: BgIcon[] = [
  // Reduced set of uneven, glowing icons spanning the whole document height
  { Icon: Rocket,        pos: 'top-[5%] left-[5%]',     size: 'w-24 h-24',  color: 'text-teal-primary/20 drop-shadow-[0_0_15px_rgba(15,127,122,0.4)]',   anim: { y: [0,-35,0], x: [0,15,0],  rotate: [0,12,0],  scale: [1,1.1,1]  }, duration: 9,  delay: 0.3 },
  { Icon: Award,         pos: 'top-[12%] left-[25%]',   size: 'w-48 h-48',  color: 'text-orange-accent/15 drop-shadow-[0_0_20px_rgba(255,122,69,0.3)]', anim: { y: [0,45,0],  x: [0,-20,0], rotate: [0,-14,0], scale: [1,1.05,1] }, duration: 11, delay: 1.1 },
  { Icon: Zap,           pos: 'top-[8%] left-[70%]',    size: 'w-16 h-16',  color: 'text-teal-primary/30 drop-shadow-[0_0_10px_rgba(15,127,122,0.5)]',   anim: { y: [0,-28,0], x: [0,-12,0], rotate: [0,8,0],   scale: [1,1.08,1] }, duration: 7,  delay: 0.7 },
  { Icon: Heart,         pos: 'top-[20%] left-[85%]',   size: 'w-32 h-32',  color: 'text-orange-accent/20 drop-shadow-[0_0_15px_rgba(255,122,69,0.4)]', anim: { y: [0,38,0],  x: [0,18,0],  rotate: [0,-10,0], scale: [1,1.12,1] }, duration: 10, delay: 1.5 },
  
  { Icon: MessageCircle, pos: 'top-[32%] left-[10%]',   size: 'w-64 h-64',  color: 'text-teal-primary/10 drop-shadow-[0_0_25px_rgba(15,127,122,0.2)]',   anim: { y: [0,30,0],  x: [0,-25,0], rotate: [0,-11,0], scale: [1,1.09,1] }, duration: 10, delay: 0.5 },
  { Icon: Target,        pos: 'top-[40%] left-[55%]',   size: 'w-20 h-20',  color: 'text-orange-accent/25 drop-shadow-[0_0_12px_rgba(255,122,69,0.4)]',  anim: { y: [0,34,0],  x: [0,-16,0], rotate: [0,-8,0],  scale: [1,1.05,1] }, duration: 11, delay: 0.8 },
  { Icon: TrendingUp,    pos: 'top-[35%] left-[82%]',   size: 'w-40 h-40',  color: 'text-teal-primary/15 drop-shadow-[0_0_18px_rgba(15,127,122,0.3)]',  anim: { y: [0,-42,0], x: [0,24,0],  rotate: [0,12,0],  scale: [1,1.08,1] }, duration: 9,  delay: 2.3 },
  
  { Icon: BarChart3,     pos: 'top-[55%] left-[5%]',    size: 'w-32 h-32',  color: 'text-orange-accent/20 drop-shadow-[0_0_15px_rgba(255,122,69,0.4)]', anim: { y: [0,40,0],  x: [0,-22,0], rotate: [0,-12,0], scale: [1,1.12,1] }, duration: 12, delay: 1.7 },
  { Icon: Shield,        pos: 'top-[65%] left-[40%]',   size: 'w-72 h-72',  color: 'text-teal-primary/10 drop-shadow-[0_0_30px_rgba(15,127,122,0.2)]',   anim: { y: [0,36,0],  x: [0,-14,0], rotate: [0,-11,0], scale: [1,1.09,1] }, duration: 9,  delay: 0.4 },
  { Icon: Handshake,     pos: 'top-[58%] left-[80%]',   size: 'w-24 h-24',  color: 'text-orange-accent/25 drop-shadow-[0_0_12px_rgba(255,122,69,0.4)]',  anim: { y: [0,32,0],  x: [0,-18,0], rotate: [0,-9,0],  scale: [1,1.08,1] }, duration: 10, delay: 0.2 },
  
  { Icon: CheckCircle,   pos: 'top-[80%] left-[15%]',   size: 'w-44 h-44',  color: 'text-teal-primary/15 drop-shadow-[0_0_20px_rgba(15,127,122,0.3)]',  anim: { y: [0,42,0],  x: [0,-24,0], rotate: [0,-13,0], scale: [1,1.11,1] }, duration: 12, delay: 1.6 },
  { Icon: Globe,         pos: 'top-[90%] left-[50%]',   size: 'w-16 h-16',  color: 'text-orange-accent/30 drop-shadow-[0_0_8px_rgba(255,122,69,0.5)]',  anim: { y: [0,26,0],  x: [0,-20,0], rotate: [0,-8,0],  scale: [1,1.07,1] }, duration: 7,  delay: 2.0 },
  { Icon: Megaphone,     pos: 'top-[85%] left-[85%]',   size: 'w-36 h-36',  color: 'text-teal-primary/18 drop-shadow-[0_0_15px_rgba(15,127,122,0.3)]',  anim: { y: [0,-36,0], x: [0,18,0],  rotate: [0,11,0],  scale: [1,1.06,1] }, duration: 10, delay: 0.6 },
];

function BgIconItem({ icon: { Icon, pos, size, color, anim, duration, delay } }: { icon: BgIcon }) {
  return (
    <motion.div
      animate={anim}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
      className={`absolute ${pos} ${color}`}
    >
      <Icon className={size} />
    </motion.div>
  );
}

export function FloatingBackgroundIcons() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {bgIcons.map((icon, i) => (
        <BgIconItem key={i} icon={icon} />
      ))}
    </div>
  );
}
