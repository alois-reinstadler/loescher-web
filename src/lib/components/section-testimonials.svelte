<script lang="ts">
	import Section from '$lib/components/section.svelte';
	import { useTranslations } from '$lib/hooks/i18n';

	const { t } = useTranslations();

	let quotes = $derived([
		{ author: t('quote_01_author'), role: t('quote_01_role'), text: t('quote_01_text') },
		{ author: t('quote_02_author'), role: t('quote_02_role'), text: t('quote_02_text') },
		{ author: t('quote_03_author'), role: t('quote_03_role'), text: t('quote_03_text') },
		{ author: t('quote_04_author'), role: t('quote_04_role'), text: t('quote_04_text') }
	]);
</script>

<Section class="bg-secondary">
	<div class="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-32">
		<h2 class="text-center text-[clamp(2rem,4vw,3.5rem)]">{t('testimonials_title')}</h2>
		<p class="mt-4 text-center text-muted-foreground">{t('testimonials_description')}</p>

		<div class="mt-16 grid gap-6 md:grid-cols-2">
			{#each quotes as quote (quote.author)}
				<blockquote class="rounded-xl border border-border bg-card p-8">
					<p class="text-foreground leading-relaxed italic">
						"{quote.text}"
					</p>
				</blockquote>
			{/each}
		</div>
	</div>
</Section>
