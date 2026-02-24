<script lang="ts">
	import { site } from '$lib/config/site';
</script>

<footer class="border-t border-border">
	<div class="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-6 md:px-12">
		<a href="/" class="font-serif text-sm tracking-[0.15em] uppercase">
			Löscher
		</a>
		<span class="text-xs text-muted-foreground">
			&copy; {new Date().getFullYear()} {site.author}
		</span>
	</div>
</footer>
