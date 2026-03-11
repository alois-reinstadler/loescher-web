<script lang="ts">
	import HeaderDarkModeToggle from './header-dark-mode-toggle.svelte';
	import logo from '$lib/assets/logo.png';

	import { useTranslations } from '$lib/hooks/i18n';
	import { replaceState } from '$app/navigation';

	import type { NavigationItem } from '$lib/config/site';
	import type { Locale } from '$lib/config/translations';

	const i18n = useTranslations();

	let navigationLinks = $derived([
		{ label: i18n.t('label_home'), href: '#home' },
		{ label: i18n.t('label_about'), href: '#about' },
		{ label: i18n.t('label_contact'), href: '#contact' }
	]) satisfies NavigationItem[];

	function toggleLocale() {
		const next: Locale = i18n.locale === 'de' ? 'en' : 'de';
		i18n.setLocale(next);
		replaceState('', { locale: next });
	}

	let mobileNavOpen = $state(false);
</script>

<header class="fixed top-0 left-0 z-30 w-full border-b border-border bg-background/90 backdrop-blur-sm">
	<div class="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 md:px-12">
		<!-- Logo -->
		<a href="/" class="block h-10">
			<img src={logo} alt="Löscher Gardinen" class="h-full w-auto invert dark:invert-0" />
		</a>

		<!-- Desktop nav -->
		<nav class="hidden items-center gap-8 md:flex">
			{#each navigationLinks as { href, label } (label)}
				<a {href} class="text-xs tracking-[0.15em] uppercase text-muted-foreground transition-colors hover:text-primary">
					{label}
				</a>
			{/each}
		</nav>

		<!-- Right: settings -->
		<div class="flex items-center gap-4">
			<HeaderDarkModeToggle />

			<button
				onclick={toggleLocale}
				class="text-xs tracking-[0.15em] uppercase text-muted-foreground transition-colors hover:text-primary cursor-pointer"
			>
				{i18n.locale === 'de' ? 'EN' : 'DE'}
			</button>

			<!-- Mobile hamburger -->
			<button
				class="flex flex-col gap-1.5 md:hidden cursor-pointer"
				onclick={() => (mobileNavOpen = !mobileNavOpen)}
				aria-label="Toggle navigation"
			>
				<span class="block h-0.5 w-5 rounded bg-foreground transition-transform" class:translate-y-[8px]={mobileNavOpen} class:rotate-45={mobileNavOpen}></span>
				<span class="block h-0.5 w-5 rounded bg-foreground transition-opacity" class:opacity-0={mobileNavOpen}></span>
				<span class="block h-0.5 w-5 rounded bg-foreground transition-transform" class:-translate-y-[8px]={mobileNavOpen} class:-rotate-45={mobileNavOpen}></span>
			</button>
		</div>
	</div>

	<!-- Mobile nav dropdown -->
	{#if mobileNavOpen}
		<nav class="flex flex-col border-t border-border bg-background px-6 py-4 md:hidden">
			{#each navigationLinks as { href, label } (label)}
				<a
					{href}
					class="py-3 text-sm tracking-[0.1em] uppercase text-muted-foreground transition-colors hover:text-primary"
					onclick={() => (mobileNavOpen = false)}
				>
					{label}
				</a>
			{/each}
		</nav>
	{/if}
</header>
