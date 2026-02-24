<script lang="ts">
	import Section from '$lib/components/section.svelte';
	import Container from '$lib/components/container.svelte';

	import { useTranslations } from '$lib/hooks/i18n';

	const { t } = useTranslations();

	export const historyLinks: Record<'year' | 'title' | 'description', string>[] = [
		{
			year: '1991',
			title: t('history_1991_title'),
			description: t('history_1991_description')
		},
		{
			year: '1997',
			title: t('history_1997_title'),
			description: t('history_1997_description')
		},
		{
			year: '1998',
			title: t('history_1998_title'),
			description: t('history_1998_description')
		},
		{
			year: '2008',
			title: t('history_2008_title'),
			description: t('history_2008_description')
		},
		{
			year: new Date().getFullYear().toString(),
			title: t('history_current_title'),
			description: t('history_current_description')
		}
	];
</script>

<Section id="about" class="relative overflow-hidden">
	<Container class="relative justify-center">
		<div class="relative grid grid-cols-[auto_auto] items-start gap-x-8 gap-y-12">
			{#each historyLinks as link, i (link.year)}
				<div class="relative flex items-center gap-6">
					{#if i === historyLinks.length - 1}
						<div
							class="absolute bottom-0 left-0 hidden h-full w-12 shrink-0 grow translate-y-full bg-background md:block"
						></div>
					{/if}
					<div class="size-12 shrink-0 rounded-full border-4 border-foreground bg-background"></div>
					<span class="hidden text-3xl font-bold text-muted-foreground md:block md:text-4xl"
						>{link.year}</span
					>
				</div>
				<div class="flex flex-col gap-2">
					<span class="text-3xl font-bold text-muted-foreground md:hidden md:text-4xl"
						>{link.year}</span
					>

					<h2 class="text-4xl font-semibold">{link.title}</h2>
					<p class="max-w-prose text-muted-foreground">{link.description}</p>
				</div>
			{/each}
			<div class="absolute top-0 left-0 -z-50 h-[calc(100%-(--spacing(12)))] w-12 translate-x-0.5">
				<div class="relative mx-auto h-full w-1 -translate-x-1/2 overflow-hidden rounded bg-border">
					<!-- Animated pulse light -->
					<div class="timeline-pulse not-dark:invert"></div>
				</div>
			</div>
		</div>
	</Container>
</Section>

<style>
	.timeline-pulse {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 40px;
		background: linear-gradient(
			to bottom,
			transparent 0%,
			oklch(63.343% 0.00007 271.152 / 0.4) 20%,
			oklch(100% 0.00011 271.152) 50%,
			oklch(28.094% 0.00003 271.152 / 0.4) 80%,
			transparent 100%
		);
		border-radius: 9999px;
		animation: pulse-travel 4s ease-in-out infinite;
	}

	@keyframes pulse-travel {
		0% {
			top: -40px;
			opacity: 0;
		}
		5% {
			opacity: 1;
		}
		95% {
			opacity: 1;
		}
		100% {
			top: 100%;
			opacity: 0;
		}
	}
</style>
