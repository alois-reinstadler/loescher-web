<script lang="ts">
	import Section from '$lib/components/section.svelte';
	import { useTranslations } from '$lib/hooks/i18n';

	const { t } = useTranslations();

	let history = $derived([
		{ year: '1991', title: t('history_1991_title'), description: t('history_1991_description') },
		{ year: '1997', title: t('history_1997_title'), description: t('history_1997_description') },
		{ year: '1998', title: t('history_1998_title'), description: t('history_1998_description') },
		{ year: '2008', title: t('history_2008_title'), description: t('history_2008_description') },
		{
			year: new Date().getFullYear().toString(),
			title: t('history_current_title'),
			description: t('history_current_description')
		}
	]);
</script>

<Section id="about" class="border-t border-border bg-secondary">
	<div class="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-32">
		<div class="flex flex-col gap-16 md:gap-20">
			{#each history as entry (entry.year)}
				<div class="md:mx-auto md:max-w-xl">
					<span class="text-sm font-medium tracking-widest text-primary uppercase">
						{entry.year}
					</span>
					<h2 class="mt-2 text-2xl md:text-3xl">{entry.title}</h2>
					<p class="mt-3 leading-relaxed text-muted-foreground">
						{entry.description}
					</p>
				</div>
			{/each}
		</div>
	</div>
</Section>
