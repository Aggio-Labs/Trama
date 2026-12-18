<!--
    Logo.svelte: the mark of Trama, a small T and a tall T, drawn in the colour of the text around it
    (currentColor), so the same mark serves the bar, the sign-in and the dark mode.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    interface Props {
        /** The width and the height of the mark, in CSS pixels. */
        size?: number
    }

    let { size = 24 }: Props = $props()
</script>

<svg class="logo" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <path class="logo-small" d="M3.5 14h9M8 14v12" />
    <path d="M14.5 6h14M21.5 6v20" />
</svg>
