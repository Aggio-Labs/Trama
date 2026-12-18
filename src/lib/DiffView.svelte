<!--
    DiffView.svelte: the differences of one file, line by line, with the numbers of each line in the
    old and the new file.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { parsePatch } from './details'

    interface Props {
        /** The differences in the unified format, or null when GitHub gives none. */
        patch: string | null
    }

    let { patch }: Props = $props()

    const lines = $derived(patch ? parsePatch(patch) : [])
</script>

{#if !patch}
    <p class="muted diff-empty">No differences to show: the file is binary, too large, or only renamed.</p>
{:else}
    <div class="diff-scroller">
        <table class="diff">
            <tbody>
                {#each lines as line, index (index)}
                    <tr class="diff-{line.kind}">
                        <td class="diff-number">{line.oldNumber ?? ''}</td>
                        <td class="diff-number">{line.newNumber ?? ''}</td>
                        <td class="diff-sign">{line.kind === 'added' ? '+' : line.kind === 'removed' ? '−' : ''}</td>
                        <td class="diff-text">{line.text}</td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>
{/if}
