<script lang="ts">
  import clsx from 'clsx'
  import { Tooltip as TooltipPrimitive } from 'bits-ui'
  import { Icon } from '@steeze-ui/svelte-icon'
  import { TooltipAutoHide, TooltipContent } from './tooltip'
  import { cn } from './utils.js'
  import type { CommentActionProps } from './types.js'

  let {
    icon,
    hoverIcon,
    label,
    pressed,
    onclick,
    class: className,
    ...rest
  }: CommentActionProps = $props()

  // Only what can be clicked changes.
  let shownOnHover = $derived(onclick ? hoverIcon : undefined)
</script>

<!-- Without onclick it only shows a state, and its tooltip explains it.
  The tooltip may cover other buttons, so it goes once the pointer leaves. -->
<TooltipAutoHide delayDuration={200} disableHoverableContent>
  <TooltipPrimitive.Trigger
    {...rest}
    {onclick}
    aria-label={label}
    aria-pressed={pressed}
    aria-disabled={!onclick}
    class={cn(
      'group/action flex items-center justify-center size-6 rounded-md text-icon-default-bold',
      {
        'cursor-pointer': onclick,
        'hover:bg-background-default-tertiary': onclick && !pressed,
        'cursor-default': !onclick
      },
      className
    )}
  >
    <Icon
      src={icon}
      class={clsx('size-4', {
        'group-hover/action:hidden group-focus-visible/action:hidden': shownOnHover
      })}
    />
    {#if shownOnHover}
      <Icon
        src={shownOnHover}
        class="size-4 hidden group-hover/action:block group-focus-visible/action:block"
      />
    {/if}
  </TooltipPrimitive.Trigger>
  <TooltipContent sideOffset={4}>{label}</TooltipContent>
</TooltipAutoHide>
