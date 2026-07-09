<script lang="ts">
	import { site, legal } from '$lib/config/site';
	import { useTranslations } from '$lib/hooks/i18n';
	import logo from '$lib/assets/logo.png';

	const { t } = useTranslations();
</script>

<footer class="border-t border-border bg-secondary">
	<div class="mx-auto max-w-[1200px] px-6 py-16 md:px-12">
		<!-- Footer content -->
		<div class="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
			<!-- Col 1: Logo + Description -->
			<div>
				<a href="#top" class="block">
					<img src={logo} alt="Löscher Logo" class="h-full w-auto pr-12 invert dark:invert-0" />
				</a>
			</div>

			<!-- Col 2: Company + Address + Contact -->
			<div class="flex flex-col gap-6 text-sm">
				<div>
					<p class="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
						{t('legal_company_name_label')}
					</p>
					<p class="mt-1 text-foreground">{legal.name}</p>
				</div>
				<div>
					<p class="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
						{t('legal_contact_label')}
					</p>
					<div class="mt-1 text-foreground">
						<p>
							<a
								class="underline decoration-transparent underline-offset-2 transition-colors hover:decoration-foreground"
								href="tel:{legal.phone}">{legal.phone}</a
							>
						</p>
						<p>
							<a
								class="underline decoration-transparent underline-offset-2 transition-colors hover:decoration-foreground"
								href="mailto:{legal.email}">{legal.email}</a
							>
						</p>
					</div>
				</div>
				<div>
					<p class="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
						{t('legal_vat_label')}
					</p>
					<p class="mt-1 text-foreground">{legal.uid}</p>
				</div>
			</div>

			<!-- Col 3: VAT + Register + Court -->
			<div class="flex flex-col gap-6 text-sm">
				<div>
					<p class="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
						{t('legal_address_label')}
					</p>
					<div class="mt-1 text-foreground">
						<p>{legal.addressStreet}</p>
						<p>{legal.addressLoc}</p>
						<p>{legal.country}</p>
					</div>
				</div>
				<div>
					<p class="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
						{t('legal_company_reg_label')}
					</p>
					<p class="mt-1 text-foreground">{legal.firmenbuch}</p>
				</div>
				<div>
					<p class="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
						{t('legal_court_label')}
					</p>
					<p class="mt-1 text-foreground">{legal.fbGericht}</p>
				</div>
			</div>

			<!-- Col 4: Memberships + Authority + Regulations -->
			<div class="flex flex-col gap-6 text-sm">
				<div>
					<p class="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
						{t('legal_memberships_label')}
					</p>
					<p class="mt-1 text-foreground">{legal.memberships}</p>
				</div>
				<div>
					<p class="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
						{t('legal_authority_label')}
					</p>
					<p class="mt-1 text-foreground">{legal.authority}</p>
				</div>
				<div>
					<p class="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
						{t('legal_regulations_label')}
					</p>
					<p class="mt-1">
						<a
							href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007517"
							target="_blank"
							rel="noopener noreferrer"
							class="underline decoration-transparent underline-offset-2 transition-colors hover:decoration-foreground"
							>Gewerbeordnung</a
						>
					</p>
				</div>
			</div>
		</div>

		<!-- Copyright -->
		<div class="mt-12 border-t border-border pt-12 text-center text-xs text-muted-foreground">
			&copy; {new Date().getFullYear()}
			{site.author}
		</div>
	</div>
</footer>
