import type { ComponentPropsWithoutRef } from 'react'
import './Button.css'

export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  /** ボタンに表示するテキスト */
  label: string
  /** 見た目のバリエーション */
  variant?: 'primary' | 'secondary'
  /** サイズ */
  size?: 'small' | 'medium' | 'large'
}

export function Button({
  label,
  variant = 'primary',
  size = 'medium',
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  const classes = ['button', `button--${variant}`, `button--${size}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={classes} {...props}>
      {label}
    </button>
  )
}
