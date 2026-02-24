<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Textarea } from '$lib/components/ui/textarea';

	import { useTranslations } from '$lib/hooks/i18n';


	import Section from '$lib/components/section.svelte';
	import Container from '$lib/components/container.svelte';

	import { legal } from '$lib/config/site'

	import {
		Map,
		MapControls,
		MapMarker,
		MarkerContent,
		MarkerTooltip
	} from '$lib/components/ui/map';

	import { Separator } from '$lib/components/ui/separator';

	const { t } = useTranslations();


	let message = $state('');
	let subject = $state('');

	// create mailto link
	const handleSubmit = () => {
		const contactEmail = 'mailto:' + legal.email;

		const encodedSubject = encodeURIComponent(subject);
		const encodedMessage = encodeURIComponent(message);

		window.open(`${contactEmail}?subject=${encodedSubject}&body=${encodedMessage}`);
	};
</script>

<Section id="contact" class="relative overflow-hidden">
	<Container class="relative w-auto flex-col py-16 md:flex-row md:pt-32">
		<span
			class="absolute top-0 -z-10 mx-auto hidden w-full -translate-y-1/6 text-center text-[23vh] font-bold text-muted md:block"
			>GET IN TOUCH</span
		>

		<div
			class="grow overflow-hidden rounded-2xl border max-md:h-96 max-md:rounded-br-none max-md:rounded-bl-none max-md:border-b-0 md:rounded-tr-none md:rounded-br-none md:border-r-0"
		>
			<Map center={[10.978965, 47.305855]} zoom={13}>
				<MapMarker longitude={10.979996} latitude={47.307667}>
					<MarkerContent>
						<div class="absolute size-2 animate-ping rounded-full bg-green-400 shadow-lg"></div>
						<div class="size-2 rounded-full bg-green-300 shadow-lg"></div>
					</MarkerContent>

					<MarkerTooltip>Löscher Gardinen</MarkerTooltip>
				</MapMarker>
				<MapControls />
			</Map>
		</div>

		<Card.Root
			class="relative grow max-md:rounded-tl-none max-md:rounded-tr-none md:max-w-sm md:rounded-tl-none md:rounded-bl-none"
		>
			<Card.Header>
				<Card.Title>{t('contact_title')}</Card.Title>
				<Card.Description>
					{t('contact_description')}
				</Card.Description>
			</Card.Header>
			<Card.Content class="space-y-4">
				<div class="space-y-2">
					<Input type="text" placeholder={t('contact_input_subject')} bind:value={subject} />
					<Textarea
						id="message"
						name="message"
						placeholder={t('contact_input_message')}
						class="min-h-32 resize-none"
						bind:value={message}
					/>
				</div>

				<Button class="w-full cursor-pointer" onclick={handleSubmit}>{t('contact_cta_send_mail')}</Button>

				<div class="relative isolate grid w-full shrink-0 place-items-center">
					<span class="z-10 bg-card px-2 text-sm text-muted-foreground">or</span>
					<Separator orientation="horizontal" class="absolute" />
				</div>

				<Button variant="outline" class="w-full" href="tel:+4352644330"
					>{t('contact_cta_call_us')}</Button
				>
			</Card.Content>
			<Card.Footer class="flex-col items-start gap-3">
				<div class="mt-4 grid gap-2 text-sm">
					<p class="font-semibold">{t('contact_disclaimer')}:</p>
					<div class="flex flex-col text-muted-foreground">
						<span>{t('contact_hours_monday_thursday')}</span>
						<span>{t('contact_hours_monday_thursday_time')}</span>
					</div>
					<div class="flex flex-col text-muted-foreground">
						<span>{t('contact_hours_friday')}</span>
						<span>{t('contact_hours_friday_time')}</span>
					</div>
				</div>
			</Card.Footer>
		</Card.Root>
	</Container>
</Section>
