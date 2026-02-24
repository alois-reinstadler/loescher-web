<script lang="ts">
	import Container from '$lib/components/container.svelte';
	import Section from '$lib/components/section.svelte';

	import ExternalLinkIcon from '@tabler/icons-svelte/icons/external-link';

	import { useTranslations } from '$lib/hooks/i18n';
	import { legal } from '$lib/config/site';

	const { t } = useTranslations();
</script>

<!-- Impressum Section -->
<Section id="legal" class="relative grid w-full place-items-center overflow-hidden">
	<Container class="flex flex-col">
		<h3 class="mb-6 text-2xl font-semibold tracking-wide text-foreground">
			{t('legal_notice')}
		</h3>
		<div class="grid gap-6 text-sm sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
			<div>
				<p class="text-muted-foreground">{t('legal_company_name_label')}</p>
				<p class="text-foreground">{legal.name}</p>
			</div>
			<div>
				<p class="text-muted-foreground">{t('legal_address_label')}</p>
				<p class="text-foreground">
					{legal.addressStreet}<br />
					{legal.addressLoc}<br />
					{legal.country}
				</p>
			</div>
			<div>
				<p class="text-muted-foreground">{t('legal_contact_label')}</p>
				<p class="text-foreground">
					{legal.phone}<br />
					{legal.email}
				</p>
			</div>
			<div>
				<p class="text-muted-foreground">{t('legal_vat_label')}</p>
				<p class="text-foreground">{legal.uid}</p>
			</div>
			<div>
				<p class="text-muted-foreground">{t('legal_company_reg_label')}</p>
				<p class="text-foreground">{legal.firmenbuch}</p>
			</div>
			<div>
				<p class="text-muted-foreground">{t('legal_court_label')}</p>
				<p class="text-foreground">{legal.fbGericht}</p>
			</div>
			<div>
				<p class="text-muted-foreground">{t('legal_memberships_label')}</p>
				<p class="text-foreground">{legal.memberships}</p>
			</div>
			<div>
				<p class="text-muted-foreground">{t('legal_authority_label')}</p>
				<p class="text-foreground">{legal.authority}</p>
			</div>
			<div>
				<p class="text-muted-foreground">{t('legal_regulations_label')}</p>
				<p class="text-foreground">
					<a
						href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007517"
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1 transition-colors hover:text-muted-foreground"
					>
						Gewerbeordnung
						<ExternalLinkIcon class="size-3" />
					</a>
				</p>
			</div>
		</div>
	</Container>
</Section>
