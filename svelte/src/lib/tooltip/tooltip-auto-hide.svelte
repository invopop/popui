<script lang="ts">
  import { Tooltip, TooltipProvider } from '$lib/tooltip'
  import { onMount, onDestroy } from 'svelte'
  import type { Snippet } from 'svelte'

  let {
    delayDuration = 700,
    disableHoverableContent = false,
    children
  }: {
    delayDuration?: number
    /** Closes it as soon as the pointer leaves the trigger, even for the tooltip itself. */
    disableHoverableContent?: boolean
    children: Snippet
  } = $props()

  let isOpen = $state(false)

  function handleScroll() {
    isOpen = false
  }

  onMount(() => {
    window.addEventListener('scroll', handleScroll, true)
  })

  onDestroy(() => {
    window.removeEventListener('scroll', handleScroll, true)
  })
</script>

<TooltipProvider {delayDuration} {disableHoverableContent}>
  <Tooltip bind:open={isOpen}>
    {@render children()}
  </Tooltip>
</TooltipProvider>
