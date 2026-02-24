export const site: SiteMetadata = {
    title: 'Löscher Gardinen',
    url: 'https://loescher-tirol.com',
    image: 'https://loescher-tirol.com/logo.png',
    description: 'Löscher Gardinen ist ein Unternehmen, das sich auf die Herstellung von Gardinen spezialisiert hat.',
    keywords: ['Löscher Gardinen', 'Löscher GmbH', 'Löscher Tirol', 'Gardinen', 'Tirol', 'Österreich', 'Textilien', 'Heimtextilien', 'Uni-Sektor', 'Deko-Sektor'],
    author: 'Löscher GmbH',
    publisher: 'Löscher GmbH',
};

export const legal: LegalInformation = {
    name: 'Günter Löscher GmbH',
    uid: 'ATU12345678',
    firmenbuch: '189265g',
    fbGericht: 'Silz',
    addressLoc: '6414 Mieming',
    addressStreet: 'Obermieming 219',
    country: 'Österreich',
    phone: '+43 5264 4330',
    fax: '+435264 6164',
    email: 'info@loescher-tirol.com',
    authority: 'Bezirkshauptmannschaft Imst',
    memberships: 'WKO'
};

export type SiteMetadata = {
    title: string;
    description: string;
    url: string;
    image: string;
    keywords: string[];
    author: string;
    publisher: string;
}

export type LegalInformation = {
    name: string;
    uid: string;
    firmenbuch: string;
    fbGericht: string;
    addressLoc: string;
    addressStreet: string;
    country: string;
    phone: string;
    fax: string;
    email: string;
    authority: string;
    memberships: string;
}

export type NavigationItem = {
    label: string;
    href: string;
    external?: boolean;
}

export type OwnerInformation = {
    name: string;
    contactMail: string;
    contactPhone: string;
    contactFax?: string;

    addressStreet: string;
    addressMunicipality: string;
    addressPostCode: string;
    addressCountry: string;
}
