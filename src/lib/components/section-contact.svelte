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

<Section id="contact">
	<div class="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-32">
		<div class="mx-auto max-w-[600px]">
			<h2 class="text-center text-[clamp(2rem,4vw,3.5rem)]">
				{t('contact_title')}
			</h2>
			<p class="mt-4 text-center text-muted-foreground">
				{t('contact_description')}
			</p>

			<div class="mt-12 rounded-xl border border-border bg-card p-8 shadow-sm">
				<form class="space-y-6" onsubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
					<div>
						<label for="subject" class="block text-xs tracking-[0.1em] uppercase text-muted-foreground mb-2">
							{t('contact_input_subject')}
						</label>
						<input
							id="subject"
							type="text"
							bind:value={subject}
							class="w-full rounded-md border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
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
							class="w-full rounded-md border border-input bg-background px-4 py-3 text-foreground outline-none resize-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
						></textarea>
					</div>

					<button
						type="submit"
						class="w-full rounded-md bg-primary px-8 py-3 text-sm font-medium tracking-wide text-primary-foreground transition-colors hover:bg-primary/85 cursor-pointer"
					>
						{t('contact_cta_send_mail')}
					</button>

					<div class="relative flex items-center justify-center">
						<div class="absolute inset-0 flex items-center"><div class="w-full border-t border-border"></div></div>
						<span class="relative bg-card px-4 text-xs text-muted-foreground uppercase tracking-wider">{t('literal_or')}</span>
					</div>

					<a
						href="tel:+4352644330"
						class="block w-full rounded-md border border-border px-8 py-3 text-center text-sm font-medium tracking-wide text-muted-foreground transition-colors hover:border-primary hover:text-primary"
					>
						{t('contact_cta_call_us')}
					</a>
				</form>
			</div>

			<div class="mt-12 text-center text-sm text-muted-foreground space-y-1">
				<p class="font-medium text-foreground">{t('contact_disclaimer')}</p>
				<p>{t('contact_hours_monday_thursday')}: {t('contact_hours_monday_thursday_time')}</p>
				<p>{t('contact_hours_friday')}: {t('contact_hours_friday_time')}</p>
			</div>
		</div>
	</div>
</Section>
