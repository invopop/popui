import type { Meta, StoryObj } from '@storybook/sveltekit'
import { Bot } from '@invopop/ui-icons'
import CommentCard from '../lib/CommentCard.svelte'
import CommentCardFormatted from './helpers/CommentCardFormatted.svelte'
import MarginDecorator from './decorartors/MarginDecorator.svelte'
import MaxWidthSmDecorator from './decorartors/MaxWidthSmDecorator.svelte'

const meta = {
  title: 'Components/CommentCard',
  component: CommentCard as any,
  tags: ['autodocs'],
  decorators: [
    () => ({ Component: MarginDecorator as any }),
    () => ({ Component: MaxWidthSmDecorator as any })
  ],
  // Undefined on purpose: Storybook gives every on* prop an action unless its
  // arg is declared, and what the card offers depends on which it has.
  args: {
    author: 'Laura Pérez',
    date: 'Dec 21',
    datetime: '2026-12-21T10:00:00Z',
    body: 'The total has to match the order.',
    onSave: undefined,
    onFlag: undefined,
    onReopen: undefined
  }
} satisfies Meta<CommentCard>

export default meta
type Story = StoryObj<typeof meta>

const done = async () => true
const long =
  'Payment terms say 30 days, but we agreed on 60 with this customer last month. Fix it here rather than send a credit note later. Who can update the default in their record?'

export const Default: Story = {}

export const Own: Story = { args: { onSave: done, onFlag: done } }

export const Important: Story = { args: { important: true } }

export const OwnImportant: Story = { args: { important: true, onSave: done, onFlag: done } }

export const Resolved: Story = {
  args: { resolved: true, resolvedLabel: 'Resolved by Marc Dubois, Dec 22', onReopen: done }
}

export const ResolvedReadOnly: Story = {
  args: { resolved: true, important: true, resolvedLabel: 'Resolved by Marc Dubois, Dec 22' }
}

export const Link: Story = { args: { href: '#thread', replies: 3 } }

export const Clamped: Story = { args: { href: '#thread', body: long, clamp: true } }

export const LongText: Story = { args: { body: long } }

export const Highlighted: Story = { args: { highlighted: true } }

export const FromAgent: Story = { args: { author: 'Agent', icon: Bot } }

export const WithReferences: Story = {
  args: {
    body: "These don't match.",
    references: [
      { text: 'doc.customer.tax_id.code', code: true },
      { text: 'supplier-invoice.pdf, page 2' }
    ]
  }
}

export const Formatted: Story = {
  render: (args) => ({ Component: CommentCardFormatted as any, props: args })
}

export const CustomClass: Story = {
  args: {
    class:
      'bg-background-default-secondary [&_[data-comment-card-author]]:text-foreground-accent [&_[data-comment-card-body]]:text-lg'
  }
}
