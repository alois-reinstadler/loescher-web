<script lang="ts">
	import Container from '$lib/components/container.svelte';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
	import { Button, buttonVariants } from '$lib/components/ui/button';

	import HeaderDarkModeToggle from './header-dark-mode-toggle.svelte';
	import HeaderLanguageSelect from './header-language-select.svelte';

	// loescher logo
	import logo from '$lib/assets/logo.png';

	// icons
	import MenuIcon from '@tabler/icons-svelte/icons/menu';
	import LanguageIcon from '@tabler/icons-svelte/icons/language';

	import { useTranslations } from '$lib/hooks/i18n';
	import { replaceState } from '$app/navigation';

	// locale flags
	import flagDE from '$lib/assets/flag-de.svg';
	import flagEN from '$lib/assets/flag-en.svg';

	import type { NavigationItem } from '$lib/config/site';
	import type { Locale } from '$lib/config/translations';
	import HeaderFontSelect from './header-font-select.svelte';

	// state
	let localeMenuOpen = $state(false);

	// mobile
	let mobileNavOpen = $state(false);
	let mobileLocaleOpen = $state(false);

	const { t, setLocale } = useTranslations();

	let navigationLinks = $derived([
		{
			label: t('label_home'),
			href: '#home'
		},
		{
			label: t('label_about'),
			href: '#about'
		},
		{
			label: t('label_contact'),
			href: '#contact'
		}
	]) satisfies NavigationItem[];

	const localeOptions = [
		{ locale: 'de', label: 'Deutsch', flag: flagDE },
		{ locale: 'en', label: 'English', flag: flagEN }
	] satisfies LocaleOption[];

	type LocaleOption = {
		locale: Locale;
		label: string;
		flag: string;
	};
</script>

<header
	class="fixed bottom-0 left-0 isolate z-30 w-full border-t bg-background/60 backdrop-blur-sm md:top-0 md:bottom-auto md:border-t-0 md:border-b"
>
	<Container class="grid grid-cols-2 md:grid-cols-3">
		<!-- Logo -->
		<div class="h-12 overflow-hidden">
			<a href="/" class="block h-full">
				<img src={logo} alt="Löscher Gardinen Logo" class="h-full w-auto invert dark:invert-0" />
			</a>
		</div>

		<!-- Navigation -->
		<nav class="hidden justify-center md:flex">
			<ul class="flex items-center gap-2">
				{#each navigationLinks as { href, label }, i (label)}
					<li>
						<Button variant="ghost" {href} class="tracking-wide">
							{label}
						</Button>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="flex items-center justify-end gap-2 md:hidden">
			<!-- language selector -->
			<DropdownMenu.Root bind:open={mobileLocaleOpen}>
				<DropdownMenu.Trigger class={buttonVariants({ variant: 'outline', size: 'icon' })}>
					<LanguageIcon class="h-[1.2rem] w-[1.2rem]" />
					<span class="sr-only">Switch language</span>
				</DropdownMenu.Trigger>

				<DropdownMenu.Content align="end" preventScroll={false}>
					{#each localeOptions as { locale, label, flag } (locale)}
						<DropdownMenu.Item>
							{#snippet child({ props }: any)}
								<Button
									{...props}
									variant="ghost"
									class="flex w-full items-center justify-start"
									onclick={() => {
										setLocale(locale);
										replaceState('', { locale });
										localeMenuOpen = false;
									}}
								>
									<img src={flag} alt={locale} class="size-4" />
									<span class="ml-1">
										{label}
									</span>
								</Button>
							{/snippet}
						</DropdownMenu.Item>
					{/each}
				</DropdownMenu.Content>
			</DropdownMenu.Root>

			<!-- language selector -->
			<DropdownMenu.Root bind:open={mobileLocaleOpen}>
				<DropdownMenu.Trigger class={buttonVariants({ variant: 'outline', size: 'icon' })}>
					<LanguageIcon class="h-[1.2rem] w-[1.2rem]" />
					<span class="sr-only">Switch language</span>
				</DropdownMenu.Trigger>

				<DropdownMenu.Content align="end" preventScroll={false}>
					{#each localeOptions as { locale, label, flag } (locale)}
						<DropdownMenu.Item>
							{#snippet child({ props }: any)}
								<Button
									{...props}
									variant="ghost"
									class="flex w-full items-center justify-start"
									onclick={() => {
										setLocale(locale);
										replaceState('', { locale });
										localeMenuOpen = false;
									}}
								>
									<img src={flag} alt={locale} class="size-4" />
									<span class="ml-1">
										{label}
									</span>
								</Button>
							{/snippet}
						</DropdownMenu.Item>
					{/each}
				</DropdownMenu.Content>
			</DropdownMenu.Root>


			<!-- mobile nav -->
			<DropdownMenu.Root bind:open={mobileNavOpen}>
				<DropdownMenu.Trigger class={buttonVariants({ variant: 'outline', size: 'icon' })}>
					<MenuIcon class="h-[1.2rem] w-[1.2rem]" />
					<span class="sr-only">Navigation menu</span>
				</DropdownMenu.Trigger>

				<DropdownMenu.Content align="end" preventScroll={false}>
					{#each navigationLinks as { href, label }, i (label)}
						<DropdownMenu.Item>
							{#snippet child({ props }: any)}
								<Button
									{...props}
									{href}
									variant="ghost"
									onclick={() => {
										// mobileNavOpen = false;
									}}
									>{label}
								</Button>
							{/snippet}
						</DropdownMenu.Item>
					{/each}
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</div>

		<!-- Site Settings -->
		<div class="hidden items-center justify-end gap-2 md:flex">
			<HeaderDarkModeToggle/>

			<HeaderFontSelect />

			<DropdownMenu.Root bind:open={localeMenuOpen}>
				<DropdownMenu.Trigger class={buttonVariants({ variant: 'outline', size: 'icon', class: 'cursor-pointer' })}>
					<LanguageIcon class="h-[1.2rem] w-[1.2rem]" />
					<span class="sr-only">Switch language</span>
				</DropdownMenu.Trigger>

				<DropdownMenu.Content align="end" preventScroll={false}>
					{#each localeOptions as { locale, label, flag } (locale)}
						<DropdownMenu.Item>
							{#snippet child({ props }: any)}
								<Button
									{...props}
									variant="ghost"
									class="flex w-full items-center justify-start"
									onclick={() => {
										setLocale(locale);
										replaceState('', { locale });
										localeMenuOpen = false;
									}}
								>
									<img src={flag} alt={locale} class="size-4" />
									<span class="ml-1">
										{label}
									</span>
								</Button>
							{/snippet}
						</DropdownMenu.Item>
					{/each}
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</div>
	</Container>
</header>
