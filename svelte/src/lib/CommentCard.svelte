<script lang="ts">
  import clsx from 'clsx'
  import { Edit, Flag, Tick } from '@invopop/ui-icons'
  import CommentAction from './CommentAction.svelte'
  import CommentForm from './CommentForm.svelte'
  import ProfileAvatar from './ProfileAvatar.svelte'
  import { cn } from './utils.js'
  import type { CommentCardProps } from './types.js'

  let {
    author,
    authorTitle,
    picture,
    icon,
    date,
    datetime,
    body,
    references = [],
    important = false,
    resolved = false,
    resolvedLabel = '',
    href,
    linkLabel = body,
    replies = 0,
    clamp = false,
    highlighted = false,
    onSave,
    onFlag,
    onReopen,
    children,
    class: className,
    ...rest
  }: CommentCardProps = $props()

  let wantsEdit = $state(false)
  let busy = $state(false)
  let editing = $derived(wantsEdit && !!onSave)
  // While editing, a click is for the form.
  let link = $derived(editing ? undefined : href)
  let faded = $derived({ 'opacity-60': resolved })
  let flagLabel = $derived.by(() => {
    if (!onFlag) return 'Important'
    return important ? 'Remove flag' : 'Flag as important'
  })

  async function save(text: string): Promise<boolean> {
    const saved = !!(await onSave?.(text))
    if (saved) wantsEdit = false
    return saved
  }

  async function run(change?: () => unknown) {
    if (busy) return
    busy = true
    try {
      await change?.()
    } finally {
      busy = false
    }
  }
</script>

<!--
  A comment, and what can be done with it. What isn't given, such as onFlag or
  href, isn't offered. With an href all of it is a link, except its buttons and
  the links in its text. The children are the text formatted, such as Markdown
  as HTML; without them the body shows as it is.
-->
<div
  {...rest}
  class={cn(
    'relative min-w-0 px-2 py-1.5 rounded-lg',
    { 'hover:bg-background-default-secondary': link, highlighted },
    className
  )}
  data-comment-card
>
  {#if link}
    <a
      href={link}
      class="absolute inset-0 rounded-lg"
      aria-label={`${author}: ${linkLabel}`}
      data-comment-card-link
    ></a>
  {/if}
  <div class={clsx('relative flex flex-col gap-1 min-w-0', { linked: link })}>
    <div class="flex items-center gap-1.5 min-w-0 text-sm text-foreground-default-secondary">
      <span class={clsx('shrink-0', faded)} data-comment-card-avatar>
        <ProfileAvatar name={author} {picture} {icon} variant="sm" />
      </span>
      <span class={clsx('flex items-baseline gap-1.5 min-w-0', faded)}>
        <span
          class="min-w-0 truncate text-base font-medium text-foreground"
          title={authorTitle}
          data-comment-card-author
        >
          {author}
        </span>
        <time class="shrink-0 tabular-nums" {datetime} title={datetime} data-comment-card-date>
          {date}
        </time>
      </span>
      <span class="flex shrink-0 items-center gap-0.5 ml-auto" data-comment-card-actions>
        {#if onSave && !editing}
          <CommentAction
            icon={Edit}
            label="Edit"
            onclick={() => (wantsEdit = true)}
            data-comment-card-edit
          />
        {/if}
        <!-- A flag that can't be changed still shows when set. -->
        {#if important || onFlag}
          <span class={clsx(faded)}>
            <CommentAction
              icon={Flag}
              label={flagLabel}
              pressed={important}
              class={clsx({ 'bg-background-critical text-icon-critical': important })}
              onclick={onFlag ? () => run(onFlag) : undefined}
              data-comment-card-flag
            />
          </span>
        {/if}
        {#if resolved && resolvedLabel}
          <CommentAction
            icon={Tick}
            label={resolvedLabel}
            class="bg-background-success text-icon-success"
            data-comment-card-resolved
          />
        {/if}
      </span>
    </div>
    {#if editing}
      <CommentForm
        value={body}
        label="Edit comment"
        submitLabel="Save"
        autofocus
        onSubmit={save}
        onCancel={() => (wantsEdit = false)}
      />
    {:else}
      <div class={clsx('flex flex-col gap-1 min-w-0', faded)}>
        <div
          class={clsx('body text-base text-foreground break-words', {
            'line-clamp-2': clamp,
            'whitespace-pre-line': !children
          })}
          data-comment-card-body
        >
          {#if children}{@render children()}{:else}{body}{/if}
        </div>
        {#each references as reference (reference.text)}
          <span
            class={clsx('text-sm text-foreground-default-secondary break-all', {
              'font-mono': reference.code
            })}
            data-comment-card-reference
          >
            {reference.text}
          </span>
        {/each}
        {#if replies > 0}
          <span class="text-sm font-medium text-foreground-accent" data-comment-card-replies>
            {replies}
            {replies === 1 ? 'reply' : 'replies'}
          </span>
        {/if}
      </div>
    {/if}
    {#if onReopen}
      <button
        type="button"
        class="self-start text-sm font-medium text-foreground-accent underline-offset-2 hover:underline"
        disabled={busy}
        onclick={() => run(onReopen)}
        data-comment-card-reopen
      >
        Reopen
      </button>
    {/if}
  </div>
</div>

<style>
  /* Clicks go through to the link underneath, except on what has its own. */
  .linked {
    pointer-events: none;
  }
  .linked :global(:is(a, button)) {
    pointer-events: auto;
  }

  .highlighted {
    animation: highlight 1.6s ease-out;
  }
  @keyframes highlight {
    from {
      background: var(--color-background-selected);
    }
  }

  .body :global(:is(p + p, ul, ol, pre):not(:first-child)) {
    margin-top: 0.25rem;
  }
  .body :global(ul) {
    list-style: disc;
    padding-left: 1.25rem;
  }
  .body :global(ol) {
    list-style: decimal;
    padding-left: 1.25rem;
  }
  .body :global(strong) {
    font-weight: 600;
  }
  .body :global(a) {
    text-decoration: underline;
  }
  .body :global(code) {
    font-family: var(--font-mono, monospace);
    font-size: 0.875em;
  }
  .body :global(pre) {
    white-space: pre-wrap;
  }
</style>
