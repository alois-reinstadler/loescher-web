<script lang="ts">
	import Container from '$lib/components/container.svelte';
	import SectionLegal from '$lib/components/section-legal.svelte';

	// loescher logo
	import logo from '$lib/assets/logo.png';

	import { site } from '$lib/config/site';
</script>

<footer class="w-full pb-6 md:pb-0">
	<!-- legal -->
	<SectionLegal />

	<!-- copyright -->
	<div class="hidden w-full border-t md:block">
		<Container class="grid place-items-center">
			<div class="flex w-full flex-row items-center justify-between gap-4 py-4">
				<a href="/" aria-label="go home">
					<img src={logo} alt={site.title} class="h-12 w-auto invert dark:invert-0" />
				</a>

				<span class="text-xs text-muted-foreground">
					© {new Date().getFullYear()}
					{site.author}
				</span>
			</div>
		</Container>
	</div>
</footer>
