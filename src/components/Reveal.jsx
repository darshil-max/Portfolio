import { motion, useReducedMotion } from 'framer-motion';

export default function Reveal({ as = 'div', children, delay = 0, ...props }) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;
  return <Component
    {...props}
    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
    whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.14 }}
    transition={{ duration: 0.55, delay, ease: [0.22, 0.61, 0.36, 1] }}
  >{children}</Component>;
}
