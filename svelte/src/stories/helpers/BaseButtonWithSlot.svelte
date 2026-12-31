<script lang="ts">
  import type { IconSource } from '@steeze-ui/svelte-icon'
  import BaseButton from '$lib/BaseButton.svelte'
  import type { ButtonVariant, IconPosition } from '$lib/types.js'

  interface Props {
    slot?: string
    disabled?: boolean
    icon?: IconSource | undefined
    iconPosition?: IconPosition
    variant?: ButtonVariant
    size?: 'sm' | 'md' | 'lg'
    dangerIcon?: boolean
    successIcon?: boolean
    shortcut?: boolean
    fullwidth?: boolean
    notification?: boolean
    href?: string
    onclick?: (event: MouseEvent) => void
  }

  let {
    slot = '',
    disabled = false,
    icon = undefined,
    iconPosition = 'left',
    variant = 'outline',
    size = 'md',
    dangerIcon = false,
    successIcon = false,
    shortcut = false,
    fullwidth = false,
    notification = false,
    href = undefined,
    onclick = undefined
  }: Props = $props()
</script>

{#if slot}
  <BaseButton
    {dangerIcon}
    {successIcon}
    {disabled}
    {icon}
    {iconPosition}
    {variant}
    {size}
    {shortcut}
    {fullwidth}
    {notification}
    {href}
    {onclick}
  >
    {slot}
  </BaseButton>
{:else}
  <BaseButton
    {dangerIcon}
    {successIcon}
    {disabled}
    {icon}
    {iconPosition}
    {variant}
    {size}
    {shortcut}
    {fullwidth}
    {notification}
    {href}
    {onclick}
  />
{/if}
