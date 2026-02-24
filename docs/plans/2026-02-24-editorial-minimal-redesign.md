# Editorial Minimal Redesign — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Redesign the Löscher Tirol single-page site from an orange-themed, feature-heavy layout to a stripped-back monochrome editorial design that relies on typography and whitespace.

**Architecture:** CSS-first redesign — replace theme variables, restyle existing Svelte components in-place, remove unused components/dependencies. No new libraries, no structural changes to routing or state management.

**Tech Stack:** SvelteKit, Tailwind CSS v4, Noto Serif Display + Geist Sans fonts, mode-watcher (dark/light)

**Design doc:** `docs/plans/2026-02-24-editorial-minimal-redesign-design.md`

---

### Task 1: Replace the color theme

**Files:**
- Modify: `src/lib/assets/theme-orange.css`
- Modify: `src/app.css`

**Step 1: Replace theme-orange.css with monochrome palette**

Replace the entire contents of `src/lib/assets/theme-orange.css` with:

```css
:root {
  --radius: 0rem;
  --background: oklch(0.985 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.145 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.965 0 0);
  --secondary-foreground: oklch(0.145 0 0);
  --muted: oklch(0.965 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.965 0 0);
  --accent-foreground: oklch(0.145 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.902 0 0);
  --input: oklch(0.902 0 0);
  --ring: oklch(0.556 0 0);
  --chart-1: oklch(0.145 0 0);
  --chart-2: oklch(0.371 0 0);
  --chart-3: oklch(0.556 0 0);
  --chart-4: oklch(0.709 0 0);
  --chart-5: oklch(0.902 0 0);
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.145 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.965 0 0);
  --sidebar-accent-foreground: oklch(0.145 0 0);
  --sidebar-border: oklch(0.902 0 0);
  --sidebar-ring: oklch(0.556 0 0);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.145 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.205 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.985 0 0);
  --primary-foreground: oklch(0.145 0 0);
  --secondary: oklch(0.205 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.205 0 0);
  --muted-foreground: oklch(0.709 0 0);
  --accent: oklch(0.205 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(0.205 0 0);
  --input: oklch(0.265 0 0);
  --ring: oklch(0.556 0 0);
  --chart-1: oklch(0.985 0 0);
  --chart-2: oklch(0.709 0 0);
  --chart-3: oklch(0.556 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.205 0 0);
  --sidebar: oklch(0.145 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.985 0 0);
  --sidebar-primary-foreground: oklch(0.145 0 0);
  --sidebar-accent: oklch(0.205 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(0.205 0 0);
  --sidebar-ring: oklch(0.556 0 0);
}
```

**Step 2: Add global editorial typography to app.css**

In `src/app.css`, add within the `@layer base` block, after the `body` rule:

```css
h1, h2, h3, h4 {
  font-family: "Noto Serif Display", serif;
  font-weight: 400;
  font-optical-sizing: auto;
  font-variation-settings: "wdth" 100;
}
```

Also remove the maplibre-related styles (`.maplibregl-popup-content`, `.maplibregl-popup-tip`, and the two stray `@apply` rules at lines 126-134).

**Step 3: Verify build**

Run: `cd /Users/alreinstadler/repos/loescher-web-legacy && npm run check`
Expected: No type errors

**Step 4: Commit**

```bash
git add src/lib/assets/theme-orange.css src/app.css
git commit -m "style: replace orange theme with monochrome editorial palette"
```

---

### Task 2: Simplify fonts in app.html

**Files:**
- Modify: `src/app.html`

**Step 1: Remove Montserrat and Raleway font imports, keep Noto Serif Display**

Replace the font section in `src/app.html` with:

```html
<!-- fonts -->
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@fontsource-variable/geist@5.2.8/index.min.css"
/>

<!-- editorial heading font -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Display:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
```

This removes: Geist Mono, Montserrat, Raleway (no longer needed since font switcher is going away).

**Step 2: Commit**

```bash
git add src/app.html
git commit -m "style: remove unused font imports, keep Geist + Noto Serif Display"
```

---

### Task 3: Remove font switcher from header

**Files:**
- Modify: `src/lib/components/header.svelte`

**Step 1: Remove HeaderFontSelect import and usage**

In `src/lib/components/header.svelte`:
- Remove the import: `import HeaderFontSelect from './header-font-select.svelte';`
- Remove the usage: `<HeaderFontSelect />` (line 184)

**Step 2: Verify build**

Run: `npm run check`
Expected: No type errors

**Step 3: Commit**

```bash
git add src/lib/components/header.svelte
git commit -m "feat: remove font switcher from header"
```

---

### Task 4: Redesign the header to editorial minimal style

**Files:**
- Modify: `src/lib/components/header.svelte`
- Modify: `src/lib/components/header-dark-mode-toggle.svelte`

**Step 1: Rewrite header.svelte**

Replace the entire contents of `src/lib/components/header.svelte` with:

```svelte
<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import HeaderDarkModeToggle from './header-dark-mode-toggle.svelte';

	import { useTranslations } from '$lib/hooks/i18n';
	import { replaceState } from '$app/navigation';

	import type { NavigationItem } from '$lib/config/site';
	import type { Locale } from '$lib/config/translations';

	const { t, locale, setLocale } = useTranslations();

	let navigationLinks = $derived([
		{ label: t('label_home'), href: '#home' },
		{ label: t('label_about'), href: '#about' },
		{ label: t('label_contact'), href: '#contact' }
	]) satisfies NavigationItem[];

	function toggleLocale() {
		const next: Locale = locale.current === 'de' ? 'en' : 'de';
		setLocale(next);
		replaceState('', { locale: next });
	}

	let mobileNavOpen = $state(false);
</script>

<header class="fixed top-0 left-0 z-30 w-full border-b border-border bg-background/80 backdrop-blur-sm">
	<div class="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-6 md:px-12">
		<!-- Logo -->
		<a href="/" class="font-serif text-lg tracking-[0.15em] uppercase">
			Löscher
		</a>

		<!-- Desktop nav -->
		<nav class="hidden items-center gap-8 md:flex">
			{#each navigationLinks as { href, label } (label)}
				<a {href} class="text-xs tracking-[0.15em] uppercase text-muted-foreground transition-colors hover:text-foreground">
					{label}
				</a>
			{/each}
		</nav>

		<!-- Right: settings -->
		<div class="flex items-center gap-4">
			<HeaderDarkModeToggle />

			<button
				onclick={toggleLocale}
				class="text-xs tracking-[0.15em] uppercase text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
			>
				{locale.current === 'de' ? 'EN' : 'DE'}
			</button>

			<!-- Mobile hamburger -->
			<button
				class="flex flex-col gap-1 md:hidden cursor-pointer"
				onclick={() => (mobileNavOpen = !mobileNavOpen)}
				aria-label="Toggle navigation"
			>
				<span class="block h-px w-5 bg-foreground transition-transform" class:translate-y-[5px]={mobileNavOpen} class:rotate-45={mobileNavOpen}></span>
				<span class="block h-px w-5 bg-foreground transition-opacity" class:opacity-0={mobileNavOpen}></span>
				<span class="block h-px w-5 bg-foreground transition-transform" class:-translate-y-[5px]={mobileNavOpen} class:-rotate-45={mobileNavOpen}></span>
			</button>
		</div>
	</div>

	<!-- Mobile nav dropdown -->
	{#if mobileNavOpen}
		<nav class="flex flex-col border-t border-border bg-background px-6 py-4 md:hidden">
			{#each navigationLinks as { href, label } (label)}
				<a
					{href}
					class="py-3 text-sm tracking-[0.1em] uppercase text-muted-foreground transition-colors hover:text-foreground"
					onclick={() => (mobileNavOpen = false)}
				>
					{label}
				</a>
			{/each}
		</nav>
	{/if}
</header>
```

**Step 2: Simplify dark mode toggle to a minimal icon**

Replace `src/lib/components/header-dark-mode-toggle.svelte` with:

```svelte
<script lang="ts">
	import SunIcon from "@lucide/svelte/icons/sun";
	import MoonIcon from "@lucide/svelte/icons/moon";
	import { toggleMode } from "mode-watcher";
</script>

<button onclick={toggleMode} class="text-muted-foreground transition-colors hover:text-foreground cursor-pointer" aria-label="Toggle theme">
	<SunIcon class="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90 dark:absolute" />
	<MoonIcon class="size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0 absolute dark:relative" />
</button>
```

**Step 3: Check `useTranslations` exposes `locale`**

Read `src/lib/hooks/i18n/index.ts` to verify the `locale` property is available from `useTranslations()`. If not, we'll need to adapt.

**Step 4: Verify build**

Run: `npm run check`
Expected: No type errors

**Step 5: Commit**

```bash
git add src/lib/components/header.svelte src/lib/components/header-dark-mode-toggle.svelte
git commit -m "style: redesign header to editorial minimal with text nav and inline language toggle"
```

---

### Task 5: Redesign the hero section (remove carousel + 3D)

**Files:**
- Modify: `src/lib/components/section-landing.svelte`
- Modify: `src/routes/+page.svelte` (remove SectionHero import)

**Step 1: Replace section-landing.svelte with typographic hero**

Replace the entire contents of `src/lib/components/section-landing.svelte` with:

```svelte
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
```

**Step 2: Remove SectionHero from +page.svelte**

In `src/routes/+page.svelte`:
- Remove: `import SectionHero from '$lib/components/section-hero.svelte';`
- Remove: `<SectionHero />`

The file becomes:

```svelte
<script lang="ts">
	import SectionLanding from '$lib/components/section-landing.svelte';
	import SectionAbout from '$lib/components/section-about.svelte';
	import SectionCustomers from '$lib/components/section-customers.svelte';
	import SectionContact from '$lib/components/section-contact.svelte';
</script>

<SectionLanding />
<SectionAbout />
<SectionCustomers />
<SectionContact />
```

**Step 3: Verify build**

Run: `npm run check`

**Step 4: Commit**

```bash
git add src/lib/components/section-landing.svelte src/routes/+page.svelte
git commit -m "style: replace hero with typographic editorial layout, remove 3D scene"
```

---

### Task 6: Redesign the About / Timeline section

**Files:**
- Modify: `src/lib/components/section-about.svelte`

**Step 1: Replace section-about.svelte with editorial timeline**

Replace the entire contents with:

```svelte
<script lang="ts">
	import Section from '$lib/components/section.svelte';
	import { useTranslations } from '$lib/hooks/i18n';

	const { t } = useTranslations();

	const history = [
		{ year: '1991', title: t('history_1991_title'), description: t('history_1991_description') },
		{ year: '1997', title: t('history_1997_title'), description: t('history_1997_description') },
		{ year: '1998', title: t('history_1998_title'), description: t('history_1998_description') },
		{ year: '2008', title: t('history_2008_title'), description: t('history_2008_description') },
		{ year: new Date().getFullYear().toString(), title: t('history_current_title'), description: t('history_current_description') }
	];
</script>

<Section id="about" class="border-b border-border">
	<div class="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-32">
		{#each history as entry, i (entry.year)}
			{#if i > 0}
				<hr class="my-16 border-border" />
			{/if}
			<div class="grid gap-6 md:grid-cols-[200px_1fr] md:gap-12">
				<div>
					<span class="text-[clamp(2rem,4vw,3.5rem)] leading-none text-muted-foreground">
						{entry.year}
					</span>
				</div>
				<div>
					<h2 class="text-2xl md:text-3xl">{entry.title}</h2>
					<p class="mt-4 max-w-prose text-muted-foreground leading-relaxed">
						{entry.description}
					</p>
				</div>
			</div>
		{/each}
	</div>
</Section>
```

**Step 2: Verify build**

Run: `npm run check`

**Step 3: Commit**

```bash
git add src/lib/components/section-about.svelte
git commit -m "style: redesign timeline to editorial grid layout"
```

---

### Task 7: Redesign the Customers section (monochrome logos)

**Files:**
- Modify: `src/lib/components/section-customers.svelte`

**Step 1: Replace section-customers.svelte**

Replace the entire contents with:

```svelte
<script lang="ts">
	import Section from '$lib/components/section.svelte';
	import { useTranslations } from '$lib/hooks/i18n';
	import * as Logo from '$lib/components/brand-logos';
	import type { Component } from 'svelte';

	const { t } = useTranslations();

	const logos: { label: string; src: Component<{ class: string }> }[] = [
		{ label: 'XXXLutz', src: Logo.Lutz },
		{ label: 'Möbelix', src: Logo.Moebelix },
		{ label: 'Lipo', src: Logo.Lipo },
		{ label: 'Lesnina', src: Logo.Lesnina },
		{ label: 'Moemax', src: Logo.Moemax },
		{ label: 'RS Möbel', src: Logo.RSMoebel },
		{ label: 'Tedox', src: Logo.Tedox }
	];
</script>

<Section id="customers" class="border-b border-border">
	<div class="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-32">
		<h2 class="text-center text-[clamp(2rem,4vw,3.5rem)]">
			{t('customers_title')}
		</h2>

		<div class="mt-20 flex flex-wrap items-center justify-center gap-x-16 gap-y-12">
			{#each logos as logo (logo.label)}
				{@const BrandLogo = logo.src}
				<div class="h-12 w-fit grayscale opacity-60 transition-all hover:grayscale-0 hover:opacity-100">
					<span class="sr-only">{logo.label}</span>
					<BrandLogo class="h-full w-auto" />
				</div>
			{/each}
		</div>
	</div>
</Section>
```

**Step 2: Verify build**

Run: `npm run check`

**Step 3: Commit**

```bash
git add src/lib/components/section-customers.svelte
git commit -m "style: monochrome logo grid with hover color restore"
```

---

### Task 8: Redesign the Contact section (remove map, minimal form)

**Files:**
- Modify: `src/lib/components/section-contact.svelte`

**Step 1: Replace section-contact.svelte**

Replace the entire contents with:

```svelte
<script lang="ts">
	import { useTranslations } from '$lib/hooks/i18n';
	import Section from '$lib/components/section.svelte';
	import { legal } from '$lib/config/site';

	const { t } = useTranslations();

	let message = $state('');
	let subject = $state('');

	const handleSubmit = () => {
		const mailto = `mailto:${legal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
		window.open(mailto);
	};
</script>

<Section id="contact" class="border-b border-border">
	<div class="mx-auto max-w-[600px] px-6 py-24 md:px-12 md:py-32">
		<h2 class="text-center text-[clamp(2rem,4vw,3.5rem)]">
			{t('contact_title')}
		</h2>
		<p class="mt-4 text-center text-muted-foreground">
			{t('contact_description')}
		</p>

		<form class="mt-16 space-y-8" onsubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
			<div>
				<label for="subject" class="block text-xs tracking-[0.1em] uppercase text-muted-foreground mb-2">
					{t('contact_input_subject')}
				</label>
				<input
					id="subject"
					type="text"
					bind:value={subject}
					class="w-full border-b border-border bg-transparent py-3 text-foreground outline-none transition-colors focus:border-foreground"
				/>
			</div>

			<div>
				<label for="message" class="block text-xs tracking-[0.1em] uppercase text-muted-foreground mb-2">
					{t('contact_input_message')}
				</label>
				<textarea
					id="message"
					bind:value={message}
					rows={5}
					class="w-full border-b border-border bg-transparent py-3 text-foreground outline-none resize-none transition-colors focus:border-foreground"
				></textarea>
			</div>

			<div class="flex flex-col items-center gap-4">
				<button
					type="submit"
					class="w-full border border-foreground px-8 py-3 text-xs tracking-[0.15em] uppercase transition-colors hover:bg-foreground hover:text-background cursor-pointer"
				>
					{t('contact_cta_send_mail')}
				</button>

				<span class="text-xs text-muted-foreground uppercase tracking-wider">
					{t('literal_or')}
				</span>

				<a
					href="tel:+4352644330"
					class="w-full border border-border px-8 py-3 text-center text-xs tracking-[0.15em] uppercase text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
				>
					{t('contact_cta_call_us')}
				</a>
			</div>
		</form>

		<div class="mt-16 text-center text-sm text-muted-foreground space-y-1">
			<p class="font-medium text-foreground">{t('contact_disclaimer')}</p>
			<p>{t('contact_hours_monday_thursday')}: {t('contact_hours_monday_thursday_time')}</p>
			<p>{t('contact_hours_friday')}: {t('contact_hours_friday_time')}</p>
		</div>

		<div class="mt-12 text-center text-sm text-muted-foreground space-y-1">
			<p>{legal.name}</p>
			<p>{legal.addressStreet}, {legal.addressLoc}</p>
			<p>{legal.country}</p>
			<p>{legal.phone} &middot; {legal.email}</p>
		</div>
	</div>
</Section>
```

**Step 2: Verify build**

Run: `npm run check`

**Step 3: Commit**

```bash
git add src/lib/components/section-contact.svelte
git commit -m "style: minimal contact form with underline inputs, no map"
```

---

### Task 9: Redesign the Footer

**Files:**
- Modify: `src/lib/components/footer.svelte`

**Step 1: Replace footer.svelte**

Replace the entire contents with:

```svelte
<script lang="ts">
	import { site } from '$lib/config/site';
</script>

<footer class="border-t border-border">
	<div class="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-6 md:px-12">
		<a href="/" class="font-serif text-sm tracking-[0.15em] uppercase">
			Löscher
		</a>
		<span class="text-xs text-muted-foreground">
			&copy; {new Date().getFullYear()} {site.author}
		</span>
	</div>
</footer>
```

**Step 2: Verify build**

Run: `npm run check`

**Step 3: Commit**

```bash
git add src/lib/components/footer.svelte
git commit -m "style: minimal one-line footer"
```

---

### Task 10: Update Section and Container base components for new spacing

**Files:**
- Modify: `src/lib/components/section.svelte`
- Modify: `src/lib/components/container.svelte`

**Step 1: Update section.svelte default padding**

In `src/lib/components/section.svelte`, change the default class from `'w-full py-12 md:py-16'` to `'w-full'` (sections now control their own padding internally).

**Step 2: Update container.svelte max-width and padding**

In `src/lib/components/container.svelte`, change the default class from `'container mx-auto flex w-full px-4 py-2 md:px-6 md:py-2.5'` to `'mx-auto flex w-full max-w-[1200px] px-6 md:px-12'`.

**Step 3: Verify build**

Run: `npm run check`

**Step 4: Commit**

```bash
git add src/lib/components/section.svelte src/lib/components/container.svelte
git commit -m "style: update base section/container spacing for editorial layout"
```

---

### Task 11: Redesign the Legal section

**Files:**
- Modify: `src/lib/components/section-legal.svelte`

**Step 1: Restyle section-legal.svelte**

Replace the entire contents with:

```svelte
<script lang="ts">
	import Section from '$lib/components/section.svelte';
	import { useTranslations } from '$lib/hooks/i18n';
	import { legal } from '$lib/config/site';
</script>

{#snippet _()}
{@const { t } = useTranslations()}

<Section id="legal">
	<div class="mx-auto max-w-[1200px] px-6 py-16 md:px-12">
		<h3 class="mb-8 text-xl">{t('legal_notice')}</h3>
		<div class="grid gap-6 text-sm sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_company_name_label')}</p>
				<p>{legal.name}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_address_label')}</p>
				<p>{legal.addressStreet}<br />{legal.addressLoc}<br />{legal.country}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_contact_label')}</p>
				<p>{legal.phone}<br />{legal.email}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_vat_label')}</p>
				<p>{legal.uid}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_company_reg_label')}</p>
				<p>{legal.firmenbuch}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_court_label')}</p>
				<p>{legal.fbGericht}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_memberships_label')}</p>
				<p>{legal.memberships}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_authority_label')}</p>
				<p>{legal.authority}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_regulations_label')}</p>
				<a
					href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007517"
					target="_blank"
					rel="noopener noreferrer"
					class="underline underline-offset-4 transition-colors hover:text-muted-foreground"
				>Gewerbeordnung</a>
			</div>
		</div>
	</div>
</Section>
{/snippet}

{@render _()}
```

Wait — the legal section uses `useTranslations()` at the top level which is fine. Let me simplify:

Replace with:

```svelte
<script lang="ts">
	import Section from '$lib/components/section.svelte';
	import { useTranslations } from '$lib/hooks/i18n';
	import { legal } from '$lib/config/site';

	const { t } = useTranslations();
</script>

<Section id="legal">
	<div class="mx-auto max-w-[1200px] px-6 py-16 md:px-12">
		<h3 class="mb-8 text-xl">{t('legal_notice')}</h3>
		<div class="grid gap-6 text-sm sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_company_name_label')}</p>
				<p>{legal.name}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_address_label')}</p>
				<p>{legal.addressStreet}<br />{legal.addressLoc}<br />{legal.country}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_contact_label')}</p>
				<p>{legal.phone}<br />{legal.email}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_vat_label')}</p>
				<p>{legal.uid}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_company_reg_label')}</p>
				<p>{legal.firmenbuch}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_court_label')}</p>
				<p>{legal.fbGericht}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_memberships_label')}</p>
				<p>{legal.memberships}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_authority_label')}</p>
				<p>{legal.authority}</p>
			</div>
			<div>
				<p class="text-xs tracking-[0.1em] uppercase text-muted-foreground mb-1">{t('legal_regulations_label')}</p>
				<a
					href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007517"
					target="_blank"
					rel="noopener noreferrer"
					class="underline underline-offset-4 transition-colors hover:text-muted-foreground"
				>Gewerbeordnung</a>
			</div>
		</div>
	</div>
</Section>
```

**Step 2: Verify build**

Run: `npm run check`

**Step 3: Commit**

```bash
git add src/lib/components/section-legal.svelte
git commit -m "style: restyle legal section with editorial label typography"
```

---

### Task 12: Clean up layout.svelte (remove ModeWatcher theme prop)

**Files:**
- Modify: `src/routes/+layout.svelte`

**Step 1: Remove orange theme reference**

In `src/routes/+layout.svelte`, change:
```svelte
<ModeWatcher defaultMode="dark" track={false} defaultTheme="orange" />
```
to:
```svelte
<ModeWatcher defaultMode="dark" track={false} />
```

The `defaultTheme="orange"` prop is no longer relevant since we've replaced the orange theme.

**Step 2: Verify build**

Run: `npm run check`

**Step 3: Commit**

```bash
git add src/routes/+layout.svelte
git commit -m "style: remove orange theme reference from ModeWatcher"
```

---

### Task 13: Remove unused dependencies

**Files:**
- Modify: `package.json`

**Step 1: Uninstall unused packages**

Run:
```bash
npm uninstall three @types/three @threlte/core maplibre-gl embla-carousel-svelte @tabler/icons-svelte
```

These are no longer used:
- `three`, `@types/three`, `@threlte/core` — 3D hero removed
- `maplibre-gl` — map removed
- `embla-carousel-svelte` — carousel removed
- `@tabler/icons-svelte` — replaced by lucide icons or removed

**Step 2: Verify build still works**

Run: `npm run check && npm run build`
Expected: Successful build

**Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: remove unused dependencies (three, maplibre, embla, tabler icons)"
```

---

### Task 14: Final visual verification and build

**Step 1: Run full build**

```bash
npm run build
```

Expected: Successful static site build in `build/` directory.

**Step 2: Preview the site**

```bash
npm run preview
```

Open in browser and verify:
- Monochrome color scheme (light and dark modes)
- Serif headings render correctly
- Header: logo, nav links, dark mode toggle, language toggle all work
- Hero: large typographic heading, CTA button with hover invert
- Timeline: year + title + description grid layout
- Customers: monochrome logos with hover color restore
- Contact: underline input form, no map
- Legal: grid of labeled items
- Footer: minimal one-line
- Language toggle switches DE/EN correctly

**Step 3: Commit any final tweaks**

```bash
git add -A
git commit -m "style: editorial minimal redesign complete"
```
