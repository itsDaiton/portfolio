import { motion, MotionProps } from 'motion/react';

export const Path = (props: React.ComponentProps<'path'> & MotionProps) => {
  return <motion.path fill="transparent" strokeWidth="3" strokeLinecap="round" {...props} />;
};
