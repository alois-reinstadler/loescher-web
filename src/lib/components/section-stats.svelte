<script lang="ts">
	import Section from '$lib/components/section.svelte';
	import { useTranslations } from '$lib/hooks/i18n';

	const { t } = useTranslations();

	let stats = $derived([
		{ value: t('stats_years'), label: t('stats_years_label') },
		{ value: t('stats_countries'), label: t('stats_countries_label') },
		{ value: t('stats_partners'), label: t('stats_partners_label') },
		{ value: t('stats_products'), label: t('stats_products_label') }
	]);
</script>

<Section class="border-t border-border bg-secondary">
	<div class="mx-auto max-w-[1200px] px-6 py-16 md:px-12 md:py-20">
		<div class="grid grid-cols-2 gap-8 md:grid-cols-4">
			{#each stats as stat (stat.label)}
				<div class="text-center">
					<span class="text-[clamp(2.5rem,5vw,4rem)] font-medium leading-none text-primary">
						{stat.value}
					</span>
					<p class="mt-2 text-sm text-muted-foreground">{stat.label}</p>
				</div>
			{/each}
		</div>
	</div>
</Section>
