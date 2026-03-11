<script lang="ts">
	import { useTranslations } from '$lib/hooks/i18n';
	import Section from '$lib/components/section.svelte';
	import heroImage from '$lib/assets/AdobeStock_584171631.jpeg';

	const { t } = useTranslations();
</script>

<Section id="home" class="relative min-h-dvh border-b border-border">
	<!-- Full-screen background image -->
	<img
		src={heroImage}
		alt=""
		class="absolute inset-0 h-full w-full object-cover"
	/>
	<!-- Overlay -->
	<div class="absolute inset-0 bg-black/60"></div>

	<!-- Content -->
	<div class="relative mx-auto flex min-h-dvh max-w-[1200px] items-center px-6 md:px-12">
		<div class="max-w-2xl py-24">
			<h1 class="text-[clamp(2.5rem,6vw,5rem)] leading-[1.1] tracking-tight text-white">
				{t('hero_title')}
			</h1>
			<p class="mt-6 max-w-lg text-lg leading-relaxed text-white/75 md:text-xl">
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
	</div>
</Section>
