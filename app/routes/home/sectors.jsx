import { JourneyScene } from '~/components/journey-scene';
import { useLocale } from '~/i18n';

const copy = {
  en: {
    label: 'For every kind of business',
    title: 'Every business has work that is left lying around.',
    lead: 'It looks different in every sector, the pattern is the same. This is what we take over.',
    items: [
      {
        name: 'Webshops and retail',
        text: 'Returns, where is my order, and carts that were left behind. An agent answers the customer with the real order status, arranges the return and brings back the customer who almost bought.',
      },
      {
        name: 'Hospitality',
        text: 'Reservations, group requests and orders with suppliers. Requests are answered while the place is running, and purchasing follows what was actually sold.',
      },
      {
        name: 'Construction and installation',
        text: 'Fault reports, work orders and quotes from drawings. The report comes in, the right engineer is planned and the work order becomes an invoice the same day.',
      },
      {
        name: 'Care and practices',
        text: 'Appointments, intakes and reporting. Less time on the phone and in the file, more time for the client, with data that stays inside.',
      },
      {
        name: 'Transport and logistics',
        text: 'Orders from mail and PDF, route planning and freight documents. Every order is in the system complete, and the planner only gets the exceptions.',
      },
      {
        name: 'Business services',
        text: 'Quotes, files and time registration. Documents are read and summarised, the proposal is ready and nothing sits waiting in somebody’s inbox.',
      },
      {
        name: 'Wholesale and production',
        text: 'Orders by mail, stock and purchasing. Orders go into the system without retyping, and you see in time what is running out.',
      },
    ],
  },
  nl: {
    label: 'Voor elk soort bedrijf',
    title: 'Elk bedrijf heeft werk dat blijft liggen.',
    lead: 'Het ziet er per branche anders uit, het patroon is hetzelfde. Dit nemen we over.',
    items: [
      {
        name: 'Webshops en retail',
        text: 'Retouren, waar blijft mijn bestelling, en winkelwagens die blijven staan. Een agent antwoordt de klant met de echte orderstatus, regelt de retour en haalt de klant terug die bijna had besteld.',
      },
      {
        name: 'Horeca',
        text: 'Reserveringen, groepsaanvragen en bestellingen bij leveranciers. Aanvragen worden beantwoord terwijl de zaak draait, en de inkoop volgt wat er echt verkocht is.',
      },
      {
        name: 'Bouw en installatie',
        text: 'Storingen, werkbonnen en offertes uit tekeningen. De melding komt binnen, de juiste monteur staat ingepland en de werkbon is dezelfde dag een factuur.',
      },
      {
        name: 'Zorg en praktijken',
        text: 'Afspraken, intakes en verslaglegging. Minder tijd aan de telefoon en in het dossier, meer tijd voor de cliënt, met gegevens die binnen blijven.',
      },
      {
        name: 'Transport en logistiek',
        text: 'Orders uit mail en pdf, ritplanning en vrachtdocumenten. Elke order staat compleet in het systeem, en de planner krijgt alleen de uitzonderingen.',
      },
      {
        name: 'Zakelijke dienstverlening',
        text: 'Offertes, dossiers en urenregistratie. Stukken worden gelezen en samengevat, het voorstel ligt klaar en niets blijft hangen in iemands inbox.',
      },
      {
        name: 'Groothandel en productie',
        text: 'Bestellingen per mail, voorraad en inkoop. Orders gaan zonder overtikken het systeem in, en je ziet op tijd wat op raakt.',
      },
    ],
  },
};

export const Sectors = () => {
  const c = copy[useLocale()] || copy.nl;
  return <JourneyScene id="home-sectors" {...c} />;
};
