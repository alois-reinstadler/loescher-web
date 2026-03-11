<script lang="ts">
	import Section from '$lib/components/section.svelte';
	import { useTranslations } from '$lib/hooks/i18n';
	import * as Logo from '$lib/components/brand-logos';
	import type { Component } from 'svelte';

	const { t } = useTranslations();

	const logos: { label: string; src: Component<{ class: string }> }[] = [
		{ label: 'XXXLutz', src: Logo.Lutz },
		{ label: 'Möbelix', src: Logo.Moebelix },
		{ label: 'Lipo', src: Logo.Lipo },
		{ label: 'Lesnina', src: Logo.Lesnina },
		{ label: 'Moemax', src: Logo.Moemax },
		{ label: 'RS Möbel', src: Logo.RSMoebel },
		{ label: 'Tedox', src: Logo.Tedox }
	];
</script>

<Section id="customers" class="border-t border-border">
	<div class="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-32">
		<p class="text-center text-sm font-medium tracking-widest text-muted-foreground uppercase">
			{t('customers_title')}
		</p>

		<div class="mt-14 flex flex-wrap items-center justify-center gap-x-16 gap-y-10">
			{#each logos as logo (logo.label)}
				{@const BrandLogo = logo.src}
				<div
					class="h-10 w-fit opacity-80 grayscale transition-all hover:opacity-100 hover:grayscale-0"
				>
					<span class="sr-only">{logo.label}</span>
					<BrandLogo class="h-full w-auto" />
				</div>
			{/each}
		</div>
	</div>
</Section>
