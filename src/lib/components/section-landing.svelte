<script lang="ts">
	import { useTranslations } from '$lib/hooks/i18n';
	import Section from '$lib/components/section.svelte';

	const { t } = useTranslations();
</script>

<Section id="home" class="flex min-h-dvh items-center justify-center border-b border-border pt-14">
	<div class="mx-auto max-w-[1200px] px-6 md:px-12 text-center">
		<h1 class="text-[clamp(3rem,8vw,6rem)] leading-[1.05] tracking-tight">
			{t('hero_title')}
		</h1>
		<p class="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground text-balance md:text-xl">
			{t('hero_description')}
		</p>
		<div class="mt-12">
			<a
				href="#contact"
				class="inline-block border border-foreground px-8 py-3 text-xs tracking-[0.15em] uppercase transition-colors hover:bg-foreground hover:text-background"
			>
				{t('hero_button_text')}
			</a>
		</div>
	</div>
</Section>
