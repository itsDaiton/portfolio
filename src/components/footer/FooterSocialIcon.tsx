import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { NavigationItem } from '../../../utils/types';
import { motion } from 'motion/react';

export const FooterSocialIcon = ({ href, icon, label }: NavigationItem) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1 }}
    aria-label={label}
  >
    <FontAwesomeIcon icon={icon} />
  </motion.a>
);
