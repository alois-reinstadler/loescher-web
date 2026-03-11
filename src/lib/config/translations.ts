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

// footer keys
| 'footer_description'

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
| 'legal_regulations_label'

// services keys
| 'services_title'
| 'services_subtitle'
| 'services_curtains_title'
| 'services_curtains_description'
| 'services_fabrics_title'
| 'services_fabrics_description'
| 'services_custom_title'
| 'services_custom_description'
| 'services_printing_title'
| 'services_printing_description'

// stats keys
| 'stats_years'
| 'stats_years_label'
| 'stats_countries'
| 'stats_countries_label'
| 'stats_partners'
| 'stats_partners_label'
| 'stats_products'
| 'stats_products_label';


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
		hero_description: 'For over 60 years, we have been active in the textile industry, standing for high-quality home textiles, timeless design, and reliable craftsmanship. Whether decorative home textiles, custom textile solutions, or durable fabrics for everyday use – we combine experience with modern standards of comfort and style.',
		hero_button_text: 'Contact us',

		// testimonials keys
		testimonials_title: 'Testimonials',
		testimonials_description: 'What our customers say',

		// quote 01 keys
		quote_01_author: 'Interior Design House',
		quote_01_role: 'Retail Partner',
		quote_01_text:
			'We have been sourcing our curtains from Löscher for over 15 years – and have never been disappointed. The quality is consistently excellent, delivery times are met, and the team always finds a solution for special requests. A partner you can truly rely on.',

		// quote 02 keys
		quote_02_author: 'Hotel Group',
		quote_02_role: 'Hospitality Partner',
		quote_02_text:
			'For our hotel rooms, one thing was especially important: textiles that are both visually convincing and withstand daily demands. With Löscher, we found exactly that. The fabrics are durable, easy to care for, and give our rooms an elegant atmosphere.',

		// quote 03 keys
		quote_03_author: 'Interior Decorator',
		quote_03_role: 'Trade Partner',
		quote_03_text:
			'As an interior decorator, I value suppliers who truly understand their craft. Löscher combines traditional craftsmanship with contemporary designs. The selection is diverse, the advice competent – and my customers are thrilled every time.',

		// quote 04 keys
		quote_04_author: 'Textile Wholesale',
		quote_04_role: 'Distribution Partner',
		quote_04_text:
			'What convinces me most about working with Löscher is the personal touch. You don\'t feel like a customer number, but like a valued partner. That makes a real difference in our industry.',

		// customers keys
		customers_title: 'Our partners trust in quality',
		customers_description: 'Our customers',

		// history keys
		history_1991_title: 'A new generation takes over',
		history_1991_description:
			'With the arrival of Junior CEO Günter Löscher in 1991, a new chapter in the company\'s history began. Under his leadership, doors opened to European neighbouring countries, and exports gained increasing importance. What once started as a regional company evolved into an internationally active manufacturer. Today, Löscher curtains are exported to numerous countries worldwide. The range grew steadily – driven by a spirit of innovation, the courage to take on challenges, and a tireless creativity that continues to define the company to this day.',
		history_1997_title: 'The first step abroad',
		history_1997_description:
			'The year 1997 marked a significant turning point: with the acquisition of the traditional Augsburger Gardinenfabrik Herzog, Löscher set foot on international terrain for the first time. This strategic expansion not only strengthened the company\'s position in the German market but also brought valuable expertise into the business. Jacquard production was subsequently increased many times over – a decisive step in meeting the growing demands of customers.',
		history_1998_title: 'In-house printing production',
		history_1998_description:
			'Just one year later, the next milestone followed: with the acquisition of the company Faber in Vienna, Löscher expanded its manufacturing depth in a key area. The in-house printing production made it possible from then on to realise designs and patterns internally – a gain in flexibility, quality control, and creative freedom.',
		history_2008_title: 'A step further',
		history_2008_description:
			'The year 2008 was defined by growth. With the incorporation of Vetter Gardinen GmbH into the group, competencies in the areas of white goods and printing were further expanded. That same year, the German company Ardison was also acquired. Both acquisitions consolidated the market position and sustainably broadened the range of services.',
		history_current_title: 'Today',
		history_current_description:
			'Through this consistent development, Löscher has been able to sustainably strengthen its product portfolio in the decorative and plain fabric sectors. What began decades ago with a vision is today a company with international reach, deeply rooted in tradition and at the same time open to the future.',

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

		// footer keys
		footer_description: 'Löscher Gardinen is a company specialising in the production of curtains and high-quality home textiles.',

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

		// services keys
		services_title: 'Home Textiles',
		services_subtitle: 'From decorative home textiles to comprehensive textile solutions – we manufacture, print, embroider, and deliver high-quality textiles for living spaces across Europe.',
		services_fabrics_title: 'Our Range',
		services_fabrics_description: 'Our range includes decorative cushions, cozy blankets, table linens, bath textiles, and much more. We offer both cost-effective solutions for the volume segment and premium products in the high-end range – always with a clear focus on quality, design, and careful craftsmanship.',
		services_curtains_title: 'Curtains',
		services_curtains_description: 'Another key focus of our company is curtains. We offer solutions for a wide range of requirements – from everyday use to exclusive living concepts for private residences and demanding hotel projects.',
		services_printing_title: 'In-House Printing & Embroidery',
		services_printing_description: 'With our in-house printing facility, we produce designs on-site – ensuring full control over quality, fast turnaround times, and flexibility for both small and large runs. Additionally, we have an exclusive embroidery workshop, allowing us to refine patterns and logos directly on-site.',
		services_custom_title: 'Made in Austria & Flexible Production',
		services_custom_description: 'A portion of our products is manufactured in Europe. We deliberately focus on high quality, flexible small quantities, and short delivery times. On request or for smaller production volumes, we also manufacture our products "Made in Austria".',

		// stats keys
		stats_years: '60+',
		stats_years_label: 'Years of Experience',
		stats_countries: '15+',
		stats_countries_label: 'Export Countries',
		stats_partners: '500+',
		stats_partners_label: 'Retail Partners',
		stats_products: '2000+',
		stats_products_label: 'Products in Range',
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
		hero_description: 'Seit über 60 Jahren sind wir in der Textilbranche tätig und stehen für hochwertige Heimtextilien, zeitloses Design und zuverlässige Verarbeitung. Ob dekorative Wohntextilien, individuelle Textillösungen oder langlebige Stoffe für den Alltag – wir verbinden Erfahrung mit modernen Ansprüchen an Komfort und Stil.',
		hero_button_text: 'Kontaktieren Sie uns',

		// testimonials keys
		testimonials_title: 'Kundenmeinungen',
		testimonials_description: 'Was unsere Kunden sagen',

		// quote 01 keys
		quote_01_author: 'Einrichtungshaus',
		quote_01_role: 'Handelspartner',
		quote_01_text:
			'Seit über 15 Jahren beziehen wir unsere Gardinen von Löscher – und wurden noch nie enttäuscht. Die Qualität ist konstant hochwertig, die Lieferzeiten werden eingehalten, und bei Sonderwünschen findet das Team immer eine Lösung. Ein Partner, auf den man sich verlassen kann.',

		// quote 02 keys
		quote_02_author: 'Hotelgruppe',
		quote_02_role: 'Hotellerie-Partner',
		quote_02_text:
			'Für unsere Hotelzimmer war uns eines besonders wichtig: Textilien, die sowohl optisch überzeugen als auch den täglichen Anforderungen standhalten. Mit Löscher haben wir genau das gefunden. Die Stoffe sind langlebig, pflegeleicht und verleihen unseren Räumen eine elegante Atmosphäre.',

		// quote 03 keys
		quote_03_author: 'Raumausstatter',
		quote_03_role: 'Fachpartner',
		quote_03_text:
			'Als Raumausstatter schätze ich Lieferanten, die ihr Handwerk verstehen. Löscher verbindet traditionelle Fertigungskunst mit zeitgemäßen Designs. Die Auswahl ist vielfältig, die Beratung kompetent – und meine Kunden sind jedes Mal begeistert.',

		// quote 04 keys
		quote_04_author: 'Textilgroßhandel',
		quote_04_role: 'Vertriebspartner',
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
		// footer keys
		footer_description: 'Löscher Gardinen ist ein Unternehmen, das sich auf die Herstellung von Gardinen und hochwertigen Heimtextilien spezialisiert hat.',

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

		// services keys
		services_title: 'Heimtextilien',
		services_subtitle: 'Von dekorativen Heimtextilien bis hin zu umfassenden Textillösungen – wir fertigen, bedrucken, besticken und liefern hochwertige Textilien für Wohnräume in ganz Europa.',
		services_fabrics_title: 'Unser Sortiment',
		services_fabrics_description: 'Unser Sortiment umfasst Zierkissen, Kuscheldecken, Tischwäsche, Badtextilien und vieles mehr. Dabei bieten wir sowohl kostengünstige Lösungen für den Volumenbereich als auch hochwertige Produkte im Premium- und High-End-Segment – stets mit einem klaren Fokus auf Qualität, Design und sorgfältige Verarbeitung.',
		services_curtains_title: 'Gardinen',
		services_curtains_description: 'Ein weiterer Schwerpunkt unseres Unternehmens liegt im Bereich Gardinen. Wir bieten Lösungen für unterschiedlichste Ansprüche – bis hin zu exklusiven Wohnkonzepten für private Wohnräume sowie anspruchsvolle Hotelprojekte.',
		services_printing_title: 'Eigene Druckerei & Stickerei',
		services_printing_description: 'Mit unserer hauseigenen Druckerei setzen wir Designs in-house um – das sorgt für volle Kontrolle über Qualität, schnelle Durchlaufzeiten und Flexibilität bei Klein- und Großserien. Zusätzlich verfügen wir über eine exklusive Stickerei, sodass wir Muster und Logos direkt vor Ort veredeln können.',
		services_custom_title: 'Made in Austria & Flexible Produktion',
		services_custom_description: 'Ein Teil unserer Produkte wird in Europa konfektioniert. Dabei setzen wir bewusst auf hohe Qualität, flexible Kleinmengen und kurze Lieferzeiten. Auf Anfrage oder bei kleineren Produktionsmengen fertigen wir unsere Produkte auch „Made in Austria".',

		// stats keys
		stats_years: '60+',
		stats_years_label: 'Jahre Erfahrung',
		stats_countries: '15+',
		stats_countries_label: 'Exportländer',
		stats_partners: '500+',
		stats_partners_label: 'Handelspartner',
		stats_products: '2000+',
		stats_products_label: 'Produkte im Sortiment',
	}
};

export type Translatable = string | number | symbol;
export type Translations<L extends string = Locale, K extends string = string> = {
	[Locale in L]: {
		[Key in K]: Translatable;
	};
};