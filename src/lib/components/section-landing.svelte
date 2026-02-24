<script lang="ts">
	import { useTranslations } from '$lib/hooks/i18n';
	import Section from '$lib/components/section.svelte';
	import heroImage from '$lib/assets/AdobeStock_584171631.jpeg';

	const { t } = useTranslations();
</script>

<Section id="home" class="min-h-dvh border-b border-border pt-16">
	<div class="mx-auto grid min-h-[calc(100dvh-4rem)] max-w-[1200px] items-center gap-12 px-6 md:grid-cols-[1.2fr_1fr] md:px-12">
		<!-- Text side -->
		<div class="py-16 md:py-24">
			<h1 class="text-[clamp(2.5rem,6vw,5rem)] leading-[1.1] tracking-tight">
				{t('hero_title')}
			</h1>
			<p class="mt-6 max-w-lg text-lg text-muted-foreground leading-relaxed md:text-xl">
				{t('hero_description')}
			</p>
			<div class="mt-10">
				<a
					href="#contact"
					class="inline-block rounded-md bg-primary px-8 py-3.5 text-sm font-medium tracking-wide text-primary-foreground transition-colors hover:bg-primary/85"
				>
					{t('hero_button_text')}
				</a>
			</div>
		</div>

		<!-- Image side -->
		<div class="hidden overflow-hidden rounded-2xl md:block">
			<img
				src={heroImage}
				alt="Heimtextilien"
				class="h-full max-h-[70vh] w-full object-cover"
			/>
		</div>
	</div>
</Section>
