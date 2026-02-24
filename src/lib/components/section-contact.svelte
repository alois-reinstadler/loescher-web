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
