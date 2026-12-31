import type { Meta, StoryObj } from '@storybook/sveltekit'
import { Tick } from '@invopop/ui-icons'
import CommentForm from '../lib/CommentForm.svelte'
import MarginDecorator from './decorartors/MarginDecorator.svelte'
import MaxWidthSmDecorator from './decorartors/MaxWidthSmDecorator.svelte'

const meta = {
  title: 'Components/CommentForm',
  component: CommentForm as any,
  tags: ['autodocs'],
  decorators: [
    () => ({ Component: MarginDecorator as any }),
    () => ({ Component: MaxWidthSmDecorator as any })
  ],
  // onCancel is undefined on purpose: see CommentCard's stories.
  args: {
    placeholder: 'Write a comment…',
    onSubmit: async () => true,
    onCancel: undefined
  }
} satisfies Meta<CommentForm>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithCancel: Story = { args: { onCancel: () => {} } }

export const Editing: Story = {
  args: {
    value: 'The total has to match the order.',
    label: 'Edit comment',
    submitLabel: 'Save',
    onCancel: () => {}
  }
}

export const WithSecondary: Story = {
  args: {
    value: 'Fixed, thanks',
    placeholder: 'Reply…',
    submitLabel: 'Reply',
    secondary: {
      label: 'Reply and resolve',
      icon: Tick,
      successIcon: true,
      onSubmit: async () => true
    }
  }
}

export const CustomClass: Story = {
  args: { class: 'gap-4 [&_[data-comment-form-buttons]]:justify-start' }
}
