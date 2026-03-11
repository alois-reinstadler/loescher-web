<script lang="ts">
	import Section from '$lib/components/section.svelte';
	import { useTranslations } from '$lib/hooks/i18n';

	import heroImage02 from '$lib/assets/AdobeStock_637506025.jpeg';

	const { t } = useTranslations();

	let services = $derived([
		{
			icon: '◈',
			title: t('services_fabrics_title'),
			description: t('services_fabrics_description')
		},
		{
			icon: '✦',
			title: t('services_curtains_title'),
			description: t('services_curtains_description')
		},
		{
			icon: '◉',
			title: t('services_printing_title'),
			description: t('services_printing_description')
		},
		{ icon: '⬡', title: t('services_custom_title'), description: t('services_custom_description') }
	]);
</script>

<Section id="services" class="border-t border-border">
	<div class="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-32">
		<!-- Header -->
		<div class="grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-center">
			<div>
				<h2 class="text-[clamp(2rem,4vw,3.5rem)]">{t('services_title')}</h2>
				<p class="mt-4 leading-relaxed text-muted-foreground">{t('services_subtitle')}</p>
			</div>
			<div class="overflow-hidden rounded-2xl">
				<img src={heroImage02} alt="Textilien" class="h-64 w-full object-cover md:h-80" />
			</div>
		</div>

		<!-- Services grid -->
		<div class="mt-16 grid gap-8 sm:grid-cols-2">
			{#each services as service (service.title)}
				<div
					class="rounded-xl border border-border bg-card p-8 transition-colors hover:border-primary/30"
				>
					<span class="text-2xl text-primary">{service.icon}</span>
					<h3 class="mt-4 text-xl">{service.title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
				</div>
			{/each}
		</div>
	</div>
</Section>
