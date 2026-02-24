<script lang="ts">
	import Section from '$lib/components/section.svelte';
	import { useTranslations } from '$lib/hooks/i18n';

	const { t } = useTranslations();

	const history = [
		{ year: '1991', title: t('history_1991_title'), description: t('history_1991_description') },
		{ year: '1997', title: t('history_1997_title'), description: t('history_1997_description') },
		{ year: '1998', title: t('history_1998_title'), description: t('history_1998_description') },
		{ year: '2008', title: t('history_2008_title'), description: t('history_2008_description') },
		{ year: new Date().getFullYear().toString(), title: t('history_current_title'), description: t('history_current_description') }
	];
</script>

<Section id="about" class="border-b border-border">
	<div class="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-32">
		{#each history as entry, i (entry.year)}
			{#if i > 0}
				<hr class="my-16 border-border" />
			{/if}
			<div class="grid gap-6 md:grid-cols-[200px_1fr] md:gap-12">
				<div>
					<span class="text-[clamp(2rem,4vw,3.5rem)] leading-none text-muted-foreground">
						{entry.year}
					</span>
				</div>
				<div>
					<h2 class="text-2xl md:text-3xl">{entry.title}</h2>
					<p class="mt-4 max-w-prose text-muted-foreground leading-relaxed">
						{entry.description}
					</p>
				</div>
			</div>
		{/each}
	</div>
</Section>
