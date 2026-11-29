import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button } from './Button.tsx'

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: { label: 'Button', variant: 'primary' },
}

export const Secondary: Story = {
  args: { label: 'Button', variant: 'secondary' },
}

export const Large: Story = {
  args: { label: 'Button', size: 'large' },
}

export const Small: Story = {
  args: { label: 'Button', size: 'small' },
}
