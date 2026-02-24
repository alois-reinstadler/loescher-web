export const locales = ['de', 'en'] as const;

export type Locale = (typeof locales)[number];

export type TranslationKey =
// literal keys
| 'literal_or'
| 'literal_and'
| 'literal_by'
| 'literal_from'
| 'literal_to'
| 'literal_until'
| 'literal_since'
| 'literal_country_AT'

// header keys
| 'label_home'
| 'label_about'
| 'label_contact'

// hero keys
| 'hero_title'
| 'hero_description'
| 'hero_button_text'

// testimonials keys
| 'testimonials_title'
| 'testimonials_description'

// quote 01 keys
| 'quote_01_author'
| 'quote_01_role'
| 'quote_01_text'

// quote 02 keys
| 'quote_02_author'
| 'quote_02_role'
| 'quote_02_text'

// quote 03 keys
| 'quote_03_author'
| 'quote_03_role'
| 'quote_03_text'

// quote 04 keys
| 'quote_04_author'
| 'quote_04_role'
| 'quote_04_text'

// customers keys
| 'customers_title'
| 'customers_description'
| 'history_1991_title'
| 'history_1991_description'
| 'history_1997_title'
| 'history_1997_description'
| 'history_1998_title'
| 'history_1998_description'
| 'history_2008_title'
| 'history_2008_description'
| 'history_current_title'
| 'history_current_description'

// contact keys
| 'contact_title'
| 'contact_description'
| 'contact_input_subject'
| 'contact_input_message'
| 'contact_cta_send_mail'
| 'contact_cta_call_us'
| 'contact_disclaimer'
| 'contact_hours_monday_thursday'
| 'contact_hours_monday_thursday_time'
| 'contact_hours_friday'
| 'contact_hours_friday_time'

// legal keys
| 'legal_notice'
| 'legal_company_name_label'
| 'legal_address_label'
| 'legal_court_label'
| 'legal_contact_label'
| 'legal_memberships_label'
| 'legal_authority_label'
| 'legal_vat_label'
| 'legal_company_reg_label'
| 'legal_regulations_label';


export const translations: Translations<Locale, TranslationKey> = {
	//english keys
	en: {
		// literal keys
		literal_or: 'or',
		literal_and: 'and',
		literal_by: 'by',
		literal_from: 'from',
		literal_to: 'to',
		literal_until: 'until',
		literal_since: 'since',
		literal_country_AT: 'Austria',

		// header keys
		label_home: 'Home',
		label_about: 'About',
		label_contact: 'Contact',

		// hero keys
		hero_title: 'Löscher Gardinen',
		hero_description: 'For over 60 years, we have been active in the textile industry, standing for high-quality home textiles, timeless design, and reliable craftsmanship. Whether living textiles, custom textile solutions, or durable fabrics for everyday use - we combine experience with modern standards of comfort and style.',
		hero_button_text: 'Contact us',

		// testimonials keys
		testimonials_title: 'Testimonials',
		testimonials_description: 'What our customers say',

		// quote 01 keys
		quote_01_author: 'John Doe',
		quote_01_role: 'CEO',
		quote_01_text:
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',

		// quote 02 keys
		quote_02_author: 'Jane Doe',
		quote_02_role: 'CTO',
		quote_02_text:
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',

		// quote 03 keys
		quote_03_author: 'Jim Beam',
		quote_03_role: 'CFO',
		quote_03_text:
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',

		// quote 04 keys
		quote_04_author: 'John Doe',
		quote_04_role: 'CEO',
		quote_04_text:
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',

		// customers keys
		customers_title: 'Our partners trust in quality',
		customers_description: 'Our customers',

		// history keys
		history_1991_title: 'A new generation takes over.',
		history_1991_description:
			'With the entry of Junior-Chef Günter Löscher in 1991, the export to the neighboring countries also began to increase. Löscher Gardinen are now exported worldwide and the program has been expanded through innovation, challenge and creativity.',
		history_1997_title: 'The first step abroad.',
		history_1997_description:
			'1997 was the takeover of the Augsburger Gardinenfabrik Herzog. This strengthened us in the German market and our production in Jaquard was increased by several times.',
		history_1998_title: 'Own printing production.',
		history_1998_description:
			'Acquisition of the company Faber in Vienna, own printing production.',
		history_2008_title: 'A step further.',
		history_2008_description:
			'In 2008, we brought the company Vetter Gardinen Gmbh into our fold, whose main area is in the Weissware and printing as well. In 2008, the company Ardison from Germany was also taken over.',
		history_current_title: 'Nowadays',
		history_current_description:
			'thus we were able to further strengthen our products in the deco and uni sector.',

		// contact keys
		contact_title: 'Contact Us',
		contact_description: 'Get in touch with us',
		contact_input_subject: 'Subject',
		contact_input_message: 'Your message',
		contact_cta_send_mail: 'Send Message',
		contact_cta_call_us: 'Call Us',
		contact_disclaimer: 'Please note our office hours',
		contact_hours_monday_thursday: 'Monday - Thursday',
		contact_hours_monday_thursday_time: '8am - 5pm',
		contact_hours_friday: 'Friday',
		contact_hours_friday_time: '8am - 1pm',

		// legal keys
		legal_notice: 'Legal Notice',
		legal_company_name_label: 'Company Name',
		legal_address_label: 'Address',
		legal_court_label: 'Registry Court',
		legal_contact_label: 'Contact',
		legal_memberships_label: 'Memberships',
		legal_authority_label: 'Supervisory Authority',
		legal_vat_label: 'VAT-No.',
		legal_company_reg_label: 'Company Register-No.',
		legal_regulations_label: 'Legal Regulations',
	},
	de: {
		// literal keys
		literal_or: 'oder',
		literal_and: 'und',
		literal_by: 'von',
		literal_from: 'von',
		literal_to: 'bis',
		literal_until: 'bis',
		literal_since: 'seit',
		literal_country_AT: 'Österreich',

		// header keys
		label_home: 'Startseite',
		label_about: 'Über uns',
		label_contact: 'Kontakt',

		// hero keys
		hero_title: 'Löscher Gardinen',
		hero_description: 'Seit über 60 Jahren sind wir in der Textilbranche tätig und stehen für hochwertige Heimtextilien, zeitloses Design und zuverlässige Verarbeitung. Ob Wohntextilien, individuelle Textillösungen oder langlebige Stoffe für den Alltag - wir verbinden Erfahrung mit modernen Ansprüchen an Komfort und Stil.',
		hero_button_text: 'Kontaktieren Sie uns',

		// testimonials keys
		testimonials_title: 'Kundenmeinungen',
		testimonials_description: 'Was unsere Kunden sagen',

		// quote 01 keys
		quote_01_author: 'Maria K.',
		quote_01_role: 'Inhaberin eines Einrichtungshauses',
		quote_01_text:
			'Seit über 15 Jahren beziehen wir unsere Gardinen von Löscher - und wurden noch nie enttäuscht. Die Qualität ist konstant hochwertig, die Lieferzeiten werden eingehalten, und bei Sonderwünschen findet das Team immer eine Lösung. Ein Partner, auf den man sich verlassen kann.',

		// quote 02 keys
		quote_02_author: 'Thomas R.',
		quote_02_role: 'Einkaufsleiter einer Hotelgruppe',
		quote_02_text:
			'Für unsere Hotelzimmer war uns eines besonders wichtig: Textilien, die sowohl optisch überzeugen als auch den täglichen Anforderungen standhalten. Mit Löscher haben wir genau das gefunden. Die Stoffe sind langlebig, pflegeleicht und verleihen unseren Räumen eine elegante Atmosphäre.',

		// quote 03 keys
		quote_03_author: 'Stefan M.',
		quote_03_role: 'Raumausstatter',
		quote_03_text:
			'Als Raumausstatter schätze ich Lieferanten, die ihr Handwerk verstehen. Löscher verbindet traditionelle Fertigungskunst mit zeitgemäßen Designs. Die Auswahl ist vielfältig, die Beratung kompetent - und meine Kunden sind jedes Mal begeistert.',

		// quote 04 keys
		quote_04_author: 'Christine L.',
		quote_04_role: 'Geschäftsführerin eines Textilgroßhandels',
		quote_04_text:
			'Was mich an der Zusammenarbeit mit Löscher besonders überzeugt, ist der persönliche Kontakt. Man fühlt sich nicht wie eine Kundennummer, sondern wie ein geschätzter Partner. Das macht in unserer Branche einen echten Unterschied.',

		// customers keys
		customers_title: 'Unsere Partner vertrauen auf Qualität',
		customers_description: '',

		// history keys
		history_1991_title: 'Eine neue Generation übernimmt',
		history_1991_description:
			'Mit dem Eintritt von Junior-Chef Günter Löscher im Jahr 1991 begann ein neues Kapitel in der Unternehmensgeschichte. Unter seiner Führung öffneten sich die Türen zu den europäischen Nachbarländern, und der Export gewann zunehmend an Bedeutung. Was einst als regionales Unternehmen begann, entwickelte sich zu einem international tätigen Hersteller. Heute werden Löscher Gardinen in zahlreiche Länder weltweit exportiert. Das Sortiment wuchs stetig – getragen von einem Geist der Innovation, dem Mut zur Herausforderung und einer unermüdlichen Kreativität, die das Unternehmen bis heute prägt.',
		history_1997_title: 'Der erste Schritt ins Ausland',
		history_1997_description:
			'Das Jahr 1997 markierte einen bedeutenden Wendepunkt: Mit der Übernahme der traditionsreichen Augsburger Gardinenfabrik Herzog setzte Löscher erstmals einen Fuß auf internationales Terrain. Diese strategische Erweiterung stärkte nicht nur die Position am deutschen Markt, sondern brachte auch wertvolles Know-how ins Unternehmen. Die Jacquard-Produktion konnte in der Folge um ein Vielfaches gesteigert werden – ein entscheidender Schritt, um den wachsenden Ansprüchen der Kunden gerecht zu werden.',
		history_1998_title: 'Eigene Druckproduktion',
		history_1998_description:
			'Nur ein Jahr später folgte der nächste Meilenstein: Mit der Übernahme der Firma Faber in Wien erweiterte Löscher seine Fertigungstiefe um einen wesentlichen Bereich. Die eigene Druckproduktion ermöglichte es fortan, Designs und Muster inhouse zu realisieren - ein Gewinn an Flexibilität, Qualitätskontrolle und kreativer Freiheit.',
		history_2008_title: 'Ein Schritt weiter',
		history_2008_description:
			'Das Jahr 2008 stand ganz im Zeichen des Wachstums. Mit der Aufnahme der Firma Vetter Gardinen GmbH in die Unternehmensgruppe wurden die Kompetenzen im Bereich Weißware und Druck weiter ausgebaut. Im selben Jahr erfolgte zudem die Übernahme der deutschen Firma Ardison. Beide Akquisitionen festigten die Marktstellung und erweiterten das Leistungsspektrum nachhaltig.',
		history_current_title: 'Heute',
		history_current_description:
			'Durch diese konsequente Entwicklung konnte Löscher sein Produktportfolio im Deko- und Uni-Sektor nachhaltig stärken. Was vor Jahrzehnten mit einer Vision begann, ist heute ein Unternehmen mit internationaler Reichweite, tief verwurzelt in Tradition und gleichzeitig offen für die Zukunft.',

		// contact keys
		contact_title: 'Kontakt',
		contact_description: 'Nehmen Sie Kontakt mit uns auf',
		contact_input_subject: 'Betreff',
		contact_input_message: 'Ihre Nachricht',
		contact_cta_send_mail: 'E-Mail senden',
		contact_cta_call_us: 'Anrufen',
		contact_disclaimer: 'Bitte beachten Sie unsere Öffnungszeiten',
		contact_hours_monday_thursday: 'Montag - Donnerstag',
		contact_hours_monday_thursday_time: '08:00 - 17:00 Uhr',
		contact_hours_friday: 'Freitag',
		contact_hours_friday_time: '08:00 - 13:00 Uhr',

		// legal keys
		legal_notice: 'Impressum',
		legal_company_name_label: 'Firmenwortlaut',
		legal_address_label: 'Anschrift',
		legal_court_label: 'Gerichtsstand',
		legal_contact_label: 'Kontakt',
		legal_memberships_label: 'Mitgliedschaften',
		legal_authority_label: 'Aufsichtsbehörde',
		legal_vat_label: 'UID-Nr.',
		legal_company_reg_label: 'Firmenbuch-Nr.',
		legal_regulations_label: 'Rechtsvorschriften',
	}
};

export type Translatable = string | number | symbol;
export type Translations<L extends string = Locale, K extends string = string> = {
	[Locale in L]: {
		[Key in K]: Translatable;
	};
};