<script lang="ts">
	import { Supports3D } from '$lib/hooks/supports-3d';
	import { useTranslations } from '$lib/hooks/i18n';
	import { Button } from '$lib/components/ui/button';
	import Section from '$lib/components/section.svelte';
	import { mode } from 'mode-watcher';

	const { t } = useTranslations();
	const loadScene = () => import('./section-hero-scene.svelte').then((m) => m.default);

	// check if the browser supports three
	const supports3D = new Supports3D();
</script>

<Section id="home" class="relative grid h-dvh w-full place-items-center overflow-hidden">
	{#if supports3D.current && mode.current === 'dark'}
		{#await loadScene()}
			<div>
				<p>Loading scene...</p>
			</div>
		{:then Scene}
			<Scene speed={10} scale={2} noiseIntensity={1.2} rotation={0.2} />
		{/await}
	{/if}
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 1440 320"
		class="absolute bottom-0 z-10 w-full translate-y-4 scale-110 fill-background blur pointer-events-none"
	>
		<path
			fill-opacity="0.30"
			d="M 0 190 L 0 105.28498658235549 C 180 105.28498658235549 180 107.24811596345542 360 107.24811596345542 C 540 107.24811596345542 540 154.48548228675708 720 154.48548228675708 C 900 154.48548228675708 900 128.80057021631123 1080 128.80057021631123 C 1260 128.80057021631123 1260 168.2400175563278 1440 168.2400175563278 C 1440 168.2400175563278 1440 320 1440 320 L 1440 320 L 0 320 Z"
		></path>
		<path
			fill-opacity="0.55"
			d="M 0 230 L 0 152.65948828612463 C 180 152.65948828612463 180 238.6781114965858 360 238.6781114965858 C 540 238.6781114965858 540 180.90411221947156 720 180.90411221947156 C 900 180.90411221947156 900 179.37993897672715 1080 179.37993897672715 C 1260 179.37993897672715 1260 124.97557911984063 1440 124.97557911984063 C 1440 124.97557911984063 1440 320 1440 320 L 1440 320 L 0 320 Z"
		></path>
		<path
			fill-opacity="1.00"
			d="M 0 270 L 0 243.8003483670879 C 180 243.8003483670879 180 205.19452507509718 360 205.19452507509718 C 540 205.19452507509718 540 219.13115398138035 720 219.13115398138035 C 900 219.13115398138035 900 237.59069204128923 1080 237.59069204128923 C 1260 237.59069204128923 1260 247.62404085406877 1440 247.62404085406877 C 1440 247.62404085406877 1440 320 1440 320 L 1440 320 L 0 320 Z"
		></path>
	</svg>

	<div class="relative">
		<div class="mx-auto max-w-7xl px-6">
			<div class="text-center sm:mx-auto lg:mt-0 lg:mr-auto">
				<h1 class="mt-8 text-6xl font-bold text-balance md:text-7xl lg:mt-16 xl:text-[5.25rem]">
					{t('hero_title')}
				</h1>
				<p class="mx-auto mt-8 max-w-2xl text-lg text-balance">
					{t('hero_description')}
				</p>
				<div class="mt-12 flex flex-col items-center justify-center gap-2 md:flex-row">
					<div
						class="border bg-foreground/10 p-0.5"
						style="border-radius: calc(0.5rem + 0.125rem + 4px);"
					>
						<Button href="/#contact" size="lg" class="rounded-xl px-5 text-base">
							<span class="text-nowrap">{t('hero_button_text')}</span>
						</Button>
					</div>
				</div>
			</div>
		</div>
	</div>
</Section>
