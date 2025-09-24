import { motion } from "motion/react";
import type { ReactNode } from "react";

const buttonVariants = {
  hover: { scale: 1.15 },
  tap: { scale: 0.9 }
};

type ButtonProps = {
  children?: ReactNode
  isLink?: boolean
}

export const Button = ({
  children,
  isLink = false
}: ButtonProps) => {
  return (
    <motion.button
      whileTap="tap"
      whileHover="hover"
      variants={buttonVariants}
      style={{
        border: isLink ? 'none' : '1px solid black',
        background: isLink ? 'none' : '#ccc'
      }}
    >
      {children}
    </motion.button>
  )
}