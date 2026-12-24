<script lang="ts">
  import clsx from 'clsx'
  import type { BaseButtonProps } from '$lib/types.ts'
  import Button from './button/button.svelte'

  let {
    icon,
    iconTheme = 'default',
    iconPosition = 'left',
    type = 'button',
    variant = 'outline',
    disabled = false,
    size = 'md',
    dangerIcon = false,
    successIcon = false,
    shortcut = false,
    fullwidth = false,
    notification = false,
    stackedLeft = false,
    stackedRight = false,
    children,
    onclick,
    class: className,
    ...rest
  }: BaseButtonProps = $props()

  let iconClass = $derived(
    clsx({ 'text-icon-critical': dangerIcon, 'text-icon-success': successIcon && !dangerIcon })
  )
  let fullWidthClass = $derived(fullwidth ? 'w-full' : '')
  let buttonProps = $derived({
    variant,
    size,
    icon,
    iconPosition,
    iconClass,
    type,
    disabled,
    stackedLeft,
    stackedRight,
    shortcut,
    onclick,
    class: `${fullWidthClass} ${className || ''}`,
    ...rest
  })
</script>

{#if children}
  <Button {...buttonProps}>
    {@render children()}
  </Button>
{:else}
  <Button {...buttonProps} />
{/if}
