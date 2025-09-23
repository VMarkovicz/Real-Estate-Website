import { type LucideProps } from "lucide-react"
import type { ComponentType, ReactNode } from "react"
import classes from './ButtonWithIcon.module.scss' 


interface IconProps extends LucideProps { }

type ButtonProps = {
  children?: ReactNode
  Icon?: ComponentType<IconProps>
}

export const ButtonWithIcon = ({
  children,
  Icon,
}: ButtonProps) => {
  return (
    <button className={classes.button}>
      {
        !!Icon && (<Icon className={classes.button__icon} />)
      }
      {children}
    </button>
  )
}