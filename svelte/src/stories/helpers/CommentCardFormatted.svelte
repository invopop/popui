<script lang="ts">
  import CommentCard from '$lib/CommentCard.svelte'
  import type { CommentCardProps } from '$lib/types.js'

  let props: CommentCardProps = $props()
</script>

<CommentCard {...props}>
  <p><strong>Check</strong> these before sending:</p>
  <ul>
    <li>the <em>tax ID</em>, in <code>doc.customer.tax_id</code></li>
    <li>the <a href="https://example.com">contract</a></li>
  </ul>
</CommentCard>
