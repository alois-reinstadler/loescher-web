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
