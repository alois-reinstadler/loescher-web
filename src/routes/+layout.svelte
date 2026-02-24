<script lang="ts">
	import '../app.css';
	import '$lib/assets/theme-orange.css';
	import favicon from '$lib/assets/favicon.svg';

	import { translations } from '$lib/config/translations';
	import { createTranslations } from '$lib/hooks/i18n';

	import { ModeWatcher } from 'mode-watcher';

	import Header from '$lib/components/header.svelte';
	import Footer from '$lib/components/footer.svelte';
	import { page } from '$app/state';

	// create translations
	createTranslations({ translations, defaultLocale: page.state.locale || 'de' });

	let { children } = $props();
</script>

<ModeWatcher defaultMode="dark" track={false} defaultTheme="orange" />

<svelte:head>
	<link rel="shortcut icon" href={favicon}>


<title>Löscher Tirol | Heimtextilien</title>
<meta name="description" content="Günter Löscher GmbH – Traditionsbetrieb in Mieming, Tirol, spezialisiert auf Gardinen, Vorhänge und hochwertige Heimtextilien." />

<!-- Google / Search Engine Tags -->
<meta itemprop="name" content="Löscher Tirol | Heimtextilien" />
<meta itemprop="description" content="Günter Löscher GmbH – Traditionsbetrieb in Mieming, Tirol, spezialisiert auf Gardinen, Vorhänge und hochwertige Heimtextilien." />
<meta itemprop="image" content="https://lh3.googleusercontent.com/gps-cs-s/AHVAweppRq-lqHpff_UAlgWNIw6o_PoBR4DE9jm6_K3-Ra9pB_GnffiJM1PrALOjlz0Im7gUSqN5hwptKe2K-kzizZUpOjbgZAt-4YhTALU7JAXYFI6pwf8J7CO1iy8_LPXU26RF1bI35g=s680-w680-h510..." />

<!-- Facebook Meta Tags -->
<meta property="og:url" content="http://www.loescher-tirol.com/" />
<meta property="og:type" content="website" />
<meta property="og:title" content="Löscher Tirol | Heimtextilien" />
<meta property="og:description" content="Günter Löscher GmbH – Traditionsbetrieb in Mieming, Tirol, spezialisiert auf Gardinen, Vorhänge und hochwertige Heimtextilien." />
<meta property="og:image" content="https://lh3.googleusercontent.com/gps-cs-s/AHVAweppRq-lqHpff_UAlgWNIw6o_PoBR4DE9jm6_K3-Ra9pB_GnffiJM1PrALOjlz0Im7gUSqN5hwptKe2K-kzizZUpOjbgZAt-4YhTALU7JAXYFI6pwf8J7CO1iy8_LPXU26RF1bI35g=s680-w680-h510..." />

<!-- Twitter Meta Tags -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Löscher Tirol | Heimtextilien" />
<meta name="twitter:description" content="Günter Löscher GmbH – Traditionsbetrieb in Mieming, Tirol, spezialisiert auf Gardinen, Vorhänge und hochwertige Heimtextilien." />
<meta name="twitter:image" content="https://lh3.googleusercontent.com/gps-cs-s/AHVAweppRq-lqHpff_UAlgWNIw6o_PoBR4DE9jm6_K3-Ra9pB_GnffiJM1PrALOjlz0Im7gUSqN5hwptKe2K-kzizZUpOjbgZAt-4YhTALU7JAXYFI6pwf8J7CO1iy8_LPXU26RF1bI35g=s680-w680-h510..." />

</svelte:head>

<Header />

{@render children()}

<Footer />
