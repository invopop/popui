<script lang="ts">
  import { onMount, tick, untrack } from 'svelte'
  import { Enter } from '@invopop/ui-icons'
  import BaseButton from './BaseButton.svelte'
  import InputTextarea from './InputTextarea.svelte'
  import { cn } from './utils.js'
  import type { CommentFormProps } from './types.js'

  let {
    value = '',
    placeholder = '',
    submitLabel = 'Comment',
    label = placeholder || submitLabel,
    rows = 3,
    autofocus = false,
    secondary,
    onSubmit,
    onCancel,
    class: className,
    ...rest
  }: CommentFormProps = $props()

  // Only where the field starts, as when editing a comment: what's typed after
  // isn't overwritten by the comment changing underneath.
  let body = $state(untrack(() => value))
  let sending = $state(false)
  let field = $state<HTMLTextAreaElement | null>(null)
  let disabled = $derived(sending || !body.trim())

  // Focused without scrolling to it, as its panel may still be sliding in.
  onMount(() => {
    if (autofocus) field?.focus({ preventScroll: true })
  })

  function submit(event: Event) {
    event.preventDefault()
    send(onSubmit)
  }

  async function send(to: CommentFormProps['onSubmit']) {
    if (disabled) return
    sending = true
    try {
      const sent = await to(body.trim())
      // An edit keeps what was saved.
      if (sent && !value) body = ''
    } finally {
      sending = false
      // Sending disables the field, which takes its focus away.
      await tick()
      field?.focus({ preventScroll: true })
    }
  }

  // Not while sending, which would finish after the form is gone, or over
  // another one opened since.
  function cancel() {
    if (!sending) onCancel?.()
  }

  function onkeydown(event: KeyboardEvent) {
    // While composing, as in Japanese, the keys are for the text's conversion.
    if (event.isComposing) return
    // Shift and Enter breaks the line.
    if (event.key === 'Enter' && !event.shiftKey) submit(event)
    if (event.key === 'Escape') cancel()
  }
</script>

<!-- The field and buttons to write a comment, reply to one or edit it. -->
<form {...rest} class={cn('flex flex-col gap-2', className)} onsubmit={submit} data-comment-form>
  <InputTextarea
    bind:ref={field}
    bind:value={body}
    {placeholder}
    {rows}
    {onkeydown}
    aria-label={label}
    disabled={sending}
    data-comment-form-field
  />
  <div class="flex items-center justify-end gap-2" data-comment-form-buttons>
    {#if onCancel}
      <BaseButton disabled={sending} onclick={cancel} data-comment-form-cancel>Cancel</BaseButton>
    {/if}
    {#if secondary}
      <BaseButton
        {disabled}
        icon={secondary.icon}
        successIcon={secondary.successIcon}
        onclick={() => send(secondary.onSubmit)}
        data-comment-form-secondary
      >
        {secondary.label}
      </BaseButton>
    {/if}
    <BaseButton
      type="submit"
      variant="primary"
      icon={Enter}
      iconPosition="right"
      shortcut
      {disabled}
      data-comment-form-submit
    >
      {submitLabel}
    </BaseButton>
  </div>
</form>
