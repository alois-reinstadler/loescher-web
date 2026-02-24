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

<Section id="about" class="bg-secondary">
	<div class="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-32">
		<div class="relative pl-8 md:pl-0">
			<!-- Vertical accent line (mobile) -->
			<div class="absolute top-0 left-0 h-full w-0.5 bg-primary/30 md:hidden"></div>

			{#each history as entry, i (entry.year)}
				{#if i > 0}
					<div class="my-12 md:my-16"></div>
				{/if}
				<div class="grid gap-4 md:grid-cols-[200px_1fr] md:gap-12">
					<div class="relative">
						<!-- Dot on timeline (mobile) -->
						<div class="absolute -left-[2.15rem] top-2 size-3 rounded-full bg-primary md:hidden"></div>
						<span class="text-[clamp(2rem,4vw,3.5rem)] font-medium leading-none text-primary">
							{entry.year}
						</span>
					</div>
					<div>
						<h2 class="text-2xl md:text-3xl">{entry.title}</h2>
						<p class="mt-3 max-w-prose text-muted-foreground leading-relaxed">
							{entry.description}
						</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</Section>
