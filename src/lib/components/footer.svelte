<script lang="ts">
	import { site, legal } from '$lib/config/site';
	import { useTranslations } from '$lib/hooks/i18n';
	import logo from '$lib/assets/logo.png';

	const { t } = useTranslations();
</script>

<footer class="bg-foreground text-background">
	<div class="mx-auto max-w-[1200px] px-6 py-16 md:px-12">
		<!-- Top: Logo + Nav -->
		<div class="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
			<div>
				<a href="/" class="block h-10">
					<img src={logo} alt="Löscher Gardinen" class="h-full w-auto dark:invert" />
				</a>
				<p class="mt-4 max-w-xs text-sm opacity-70">
					{site.description}
				</p>
			</div>

			<div class="flex flex-col gap-2 text-sm">
				<a href="#home" class="opacity-70 transition-opacity hover:opacity-100">{t('label_home')}</a>
				<a href="#about" class="opacity-70 transition-opacity hover:opacity-100">{t('label_about')}</a>
				<a href="#contact" class="opacity-70 transition-opacity hover:opacity-100">{t('label_contact')}</a>
			</div>

			<div class="text-sm opacity-70">
				<p>{legal.name}</p>
				<p>{legal.addressStreet}</p>
				<p>{legal.addressLoc}, {legal.country}</p>
				<p class="mt-2">{legal.phone}</p>
				<p>{legal.email}</p>
			</div>
		</div>

		<!-- Legal grid -->
		<div class="mt-12 border-t border-background/20 pt-8">
			<h4 class="mb-6 text-sm font-medium opacity-90">{t('legal_notice')}</h4>
			<div class="grid gap-4 text-xs opacity-60 sm:grid-cols-2 md:grid-cols-4">
				<div>
					<span class="uppercase tracking-wider">{t('legal_vat_label')}</span>
					<p class="mt-1">{legal.uid}</p>
				</div>
				<div>
					<span class="uppercase tracking-wider">{t('legal_company_reg_label')}</span>
					<p class="mt-1">{legal.firmenbuch}</p>
				</div>
				<div>
					<span class="uppercase tracking-wider">{t('legal_court_label')}</span>
					<p class="mt-1">{legal.fbGericht}</p>
				</div>
				<div>
					<span class="uppercase tracking-wider">{t('legal_memberships_label')}</span>
					<p class="mt-1">{legal.memberships}</p>
				</div>
				<div>
					<span class="uppercase tracking-wider">{t('legal_authority_label')}</span>
					<p class="mt-1">{legal.authority}</p>
				</div>
				<div>
					<span class="uppercase tracking-wider">{t('legal_regulations_label')}</span>
					<p class="mt-1">
						<a
							href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007517"
							target="_blank"
							rel="noopener noreferrer"
							class="underline underline-offset-2 hover:opacity-100"
						>Gewerbeordnung</a>
					</p>
				</div>
			</div>
		</div>

		<!-- Copyright -->
		<div class="mt-8 border-t border-background/20 pt-6 text-center text-xs opacity-50">
			&copy; {new Date().getFullYear()} {site.author}
		</div>
	</div>
</footer>
