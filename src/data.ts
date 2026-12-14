import { CarFront, ShieldCheck, Siren, HardHat, HeartPulse, ShoppingBag, Dog, Zap } from '@lucide/astro';

export const contact = {
  tel: 'tel:+31748200297',
  number: '074 82 00 297',
  email: 'info@veritassecurity.nl',
  maps: 'https://www.google.com/maps/search/?api=1&query=Veritas+Security+Wegtersweg+14+7556+BR+Hengelo',
};

export const services = [
  {
    name: 'Mobiele surveillance',
    slug: 'mobiele-surveillance',
    image: 'surveillance',
    icon: CarFront,
    intro:
      'Onze surveillanten rijden in Twente van locatie naar locatie. Zo is er ook iemand bij uw pand als de laatste medewerker naar huis is.',
    text: 'Misschien wilt u dat iemand de werkdag samen met uw medewerkers afsluit. Of zoekt u iemand die in het weekend langsgaat bij uw bedrijf. We spreken met u af wanneer we langskomen, waar we op letten en wie we bij bijzonderheden bellen.',
    options: [
      'Openings- en sluitrondes',
      'Begeleiding bij het afsluiten van uw pand',
      'Gezamenlijke surveillance op bedrijventerreinen',
      'Inzicht in de uitgevoerde rondes',
    ],
  },
  {
    name: 'Objectbeveiliging',
    slug: 'objectbeveiliging',
    image: 'object',
    icon: ShieldCheck,
    intro:
      'Een vertrouwd gezicht bij de ingang, een aanspreekpunt voor bezoekers en toezicht in en rond uw gebouw.',
    text: 'Bij een gemeentehuis vraagt de ontvangst van bezoekers iets anders dan bij een magazijn. Samen bespreken we de dagelijkse gang van zaken op uw locatie. Onze beveiligers leren het gebouw en uw medewerkers kennen en nemen de afgesproken taken van uw team over.',
    options: [
      'Ontvangst van gasten en leveranciers',
      'Toezicht op uw locatie',
      'Rondes in en om het gebouw',
      'Overdracht aan uw eigen medewerkers',
    ],
  },
  {
    name: 'Alarmopvolging',
    slug: 'alarmopvolging',
    image: 'alarm',
    icon: Siren,
    intro:
      'Gaat het alarm af bij uw bedrijf of woning? Een beveiliger gaat voor u ter plaatse, ook midden in de nacht.',
    text: 'U wilt bij een melding snel weten wat er aan de hand is. Wij nemen de opvolging voor onze rekening en houden u op de hoogte. Vooraf bepalen we samen wie uw contactpersonen zijn en hoe u het verslag wilt ontvangen.',
    options: [
      'Opvolging bij bedrijven en woningen',
      'Inzet buiten kantooruren en in het weekend',
      'Contact met de afgesproken personen',
      'Verslag van de melding en de afhandeling',
    ],
  },
  {
    name: 'Bouwplaatsbeveiliging',
    slug: 'bouwplaats-beveiliging',
    image: 'bouw',
    icon: HardHat,
    intro:
      'Van de eerste werkzaamheden tot de oplevering houden we toezicht op uw bouwplaats, materialen en machines.',
    text: 'De inrichting en drukte op een bouwplaats veranderen voortdurend. We stemmen de inzet af met de uitvoerder en passen die aan als de bouw een volgende fase ingaat. Ook voor een korte periode, zoals de bouwvak, kunt u ons inschakelen.',
    options: [
      'Toezicht tijdens en na werktijd',
      'Tijdelijke inzet in vakanties',
      'Beveiliging tijdens de oplevering',
    ],
  },
  {
    name: 'Zorgbeveiliging',
    slug: 'zorgbeveiliging',
    image: 'zorg',
    icon: HeartPulse,
    intro:
      'Onze beveiligers ondersteunen zorgmedewerkers en helpen om de rust te bewaren voor patiënten, bewoners en bezoekers.',
    text: 'Op een zorglocatie is het belangrijk om mensen op hun gemak te stellen. Onze medewerkers maken contact, luisteren en helpen als de spanning oploopt. We stemmen hun rol af met uw zorgteam, zodat duidelijk is wie waarvoor aanspreekbaar is.',
    options: [
      'Ondersteuning van het zorgteam',
      'Begeleiding van bezoekers',
      'Toezicht in en om de zorglocatie',
    ],
  },
  {
    name: 'Winkelsurveillance',
    slug: 'winkel-surveillance',
    image: 'winkel',
    icon: ShoppingBag,
    intro:
      'Een herkenbaar aanspreekpunt op de winkelvloer voor uw klanten en collega’s, ook tijdens drukke winkeldagen.',
    text: 'Iedere winkel heeft een eigen ritme. Samen met de filiaalmanager kijken we waar en wanneer extra toezicht gewenst is. Onze winkelsurveillanten staan uw personeel bij en zorgen dat klanten zich welkom voelen.',
    options: [
      'Toezicht in winkels en winkelcentra',
      'Ondersteuning bij incidenten',
      'Extra inzet op piekmomenten',
    ],
  },
  {
    name: 'Ad-hocbeveiliging',
    slug: 'ad-hoc-beveiliging',
    image: 'spoed',
    icon: Zap,
    intro:
      'Plotseling beveiliging nodig door schade aan uw pand of uitval van personeel? Bel ons om de mogelijkheden te bespreken.',
    text: 'Na bijvoorbeeld een brand of een inbraak kan een locatie tijdelijk extra toezicht nodig hebben. We bespreken direct met u waar hulp nodig is, voor welke periode en welke inzet op dat moment mogelijk is.',
    options: [
      'Tijdelijke bewaking na schade',
      'Vervanging bij personeelsuitval',
      'Extra toezicht tijdens verbouwingen',
    ],
  },
  {
    name: 'Hondenbeveiliging',
    slug: 'hondenbeveiliging',
    image: 'hond',
    icon: Dog,
    intro:
      'Voor terreinen en locaties waar extra toezicht gewenst is, zetten we een professionele geleider met een gecertificeerde hond in.',
    text: 'Samen beoordelen we of de aanwezigheid van een hond past bij uw locatie, de werkzaamheden en de mensen die er komen. De hond en de vaste geleider werken als team. U houdt één aanspreekpunt voor de inzet.',
    options: [
      'Bewaking van bedrijfsterreinen',
      'Toezicht op bouwprojecten',
      'Tijdelijke of terugkerende inzet',
    ],
  },
];

export const serviceUrl = (slug: string) => '/beveiliging/' + slug + '/';
