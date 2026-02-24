<script lang="ts">
	import Section from '$lib/components/section.svelte';
	import Container from '$lib/components/container.svelte';

	import LogoLesnina from '$lib/assets/logo-lesnina.svg';
	import LogoLipo from '$lib/assets/logo-lipo.svg';
	import LogoMoebelix from '$lib/assets/logo-moebelix.svg';
	import LogoMoemax from '$lib/assets/logo-moemax.svg';
	import LogoRsMoebel from '$lib/assets/logo-rs-moebel.svg';
	import LogoTedox from '$lib/assets/logo-tedox.svg';
	import LogoXXXLutz from '$lib/assets/logo-xxxlutz.svg';

	import * as Logo from '$lib/components/brand-logos';

	import { useTranslations } from '$lib/hooks/i18n';
	import type { Component } from 'svelte';



	const { t } = useTranslations();

	const logos = [
		{
			label: 'XXXLutz',
			class: 'h-12 w-fit',
			src: Logo.Lutz
		},
		{
			label: 'Möbelix',
			class: 'h-10 w-fit dark:brightness-120',
			src: Logo.Moebelix
		},
		{
			label: 'Lipo',
			class: 'h-16 w-fit',
			src: Logo.Lipo
		},
		{
			label: 'Lesnina',
			class: 'h-14 w-fit',
			src: Logo.Lesnina
		},
		{
			label: 'Moemax',
			class: 'h-14 w-fit',
			src: Logo.Moemax
		},
		{
			label: 'RS Moebel',
			class: 'h-14 w-fit brightness-150',
			src: Logo.RSMoebel
		},
		{
			label: 'Tedox',
			class: 'h-10 w-fit',
			src: Logo.Tedox
		}
	] satisfies BrandLogoItem[];

	type BrandLogoItem = {
		label: string;
		class: string;
		src: Component<{ class: string }>;
	};
</script>

<Section id="customers" class="relative overflow-hidden">
	<Container class="relative">
		<div class="mx-auto max-w-5xl">
			<h2 class="text-center text-4xl font-medium lg:text-5xl">
				{t('customers_title')}
			</h2>

			<div
				class="mt-20 flex w-full flex-wrap items-center justify-center gap-x-12 gap-y-8 sm:gap-x-16 sm:gap-y-12"
			>
				{#each logos as logo (logo.label)}
				{@const BrandLogo = logo.src}	
				<div class={logo.class}>
					<span class="sr-only">{logo.label}</span>
					<BrandLogo class="w-full h-full"/>
				</div>
				{/each}
			</div>
		</div>
	</Container>
</Section>
