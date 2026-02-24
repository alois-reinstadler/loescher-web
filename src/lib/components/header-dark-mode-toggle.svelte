<script lang="ts">
	import SunIcon from "@lucide/svelte/icons/sun";
	import MoonIcon from "@lucide/svelte/icons/moon";
	import { toggleMode } from "mode-watcher";
</script>

<button onclick={toggleMode} class="relative text-muted-foreground transition-colors hover:text-foreground cursor-pointer" aria-label="Toggle theme">
	<SunIcon class="size-4 rotate-0 scale-100 transition-all dark:scale-0 dark:-rotate-90" />
	<MoonIcon class="absolute top-0 left-0 size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
</button>
