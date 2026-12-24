<script lang="ts">
  import { Tooltip as TooltipPrimitive } from 'bits-ui'
  import { Icon } from '@steeze-ui/svelte-icon'
  import { TooltipAutoHide, TooltipContent } from './tooltip'
  import { cn } from './utils.js'
  import type { CommentActionProps } from './types.js'

  let { icon, label, pressed, onclick, class: className, ...rest }: CommentActionProps = $props()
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
      'flex items-center justify-center size-6 rounded-md text-icon-default-bold',
      {
        'hover:bg-background-default-tertiary': onclick && !pressed,
        'cursor-default': !onclick
      },
      className
    )}
  >
    <Icon src={icon} class="size-4" />
  </TooltipPrimitive.Trigger>
  <TooltipContent sideOffset={4}>{label}</TooltipContent>
</TooltipAutoHide>
