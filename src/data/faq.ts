/**
 * FAQ — grouped. Edit freely; the page renders whatever is here.
 * Only include answers the pub has confirmed. Ideas to add once known:
 * children's policy, dogs, parking, check-in/out times, breakfast,
 * accessible rooms, private-hire capacities.
 */
import { site } from "./site";

const kitchenClosed = site.comingSoon.menu;

export const faqGroups = [
  {
    title: kitchenClosed ? "Opening hours & drinks" : "Eating & drinking",
    items: [
      { q: "When are you open?", a: "We’re open to everyone Wednesday to Saturday from 6pm until close. We’re also open seven days a week for private bookings; get in touch to arrange yours." },
      { q: "Do I need to book a table?", a: "We’d recommend it, especially on Friday and Saturday evenings. Tables can be booked for Wednesday to Saturday on the Book a Table page; for any other day, send us a private hire enquiry." },
      // While the kitchen is closed, say so plainly instead of the allergy answer
      kitchenClosed
        ? { q: "Do you serve food?", a: "Not yet. We’re serving drinks only while our kitchen gets ready for a new seasonal menu, with full allergen information. Join the newsletter and we’ll tell you when food is on." }
        : { q: "Do you cater for allergies and dietary requirements?", a: "Please tell us about any allergies or dietary needs when you book and again when you order. The team will talk you through what’s on and adapt a dish where we safely can." },
    ],
  },
  {
    title: "Staying with us",
    items: [
      {
        q: "How do I book a room?",
        a: site.bookingComUrl
          ? "You can see every room, with photos, rates and live availability, on our Booking.com page. If you’d rather book direct, send us an enquiry from the Rooms page with your dates and we’ll come back to you with availability and rates."
          : "Send us an enquiry from the Rooms page with your dates and we’ll come back to you with availability and rates.",
      },
    ],
  },
  {
    title: "Events & private hire",
    items: [
      { q: "Can I book the pub for a private event?", a: "Yes, we’re open seven days a week for private bookings, daytime or evening. Tell us about your event on the Private Hire page and we’ll come back to you with availability and options. Your date is only held once we’ve confirmed it with you." },
      { q: "What kind of events can I hold?", a: "Birthdays, weddings and receptions, anniversaries, christenings, wakes and celebrations of life, company dinners and Christmas parties. If it’s something else, just tell us what you have in mind." },
      kitchenClosed
        ? { q: "Can you provide food for a private event?", a: "Our kitchen isn’t open yet. Tell us what you’d like for food in your enquiry and we’ll talk through the options for your date." }
        : { q: "Can you provide food for a private event?", a: "Yes. Tell us about your group, your budget and any dietary needs and we’ll put together food and drink to suit." },
      { q: "How do I find out what’s on?", a: "Upcoming events are listed on our Events page. New events go on Instagram and to our newsletter first, so sign up to hear about them before anyone else." },
      { q: "Do you sell gift cards?", a: "We do. Send us a gift card enquiry with the amount and who it’s for, and we’ll take payment over the phone or by bank transfer. You can collect the card from the bar, or we’ll post it to you or straight to the recipient." },
    ],
  },
  {
    title: "Getting here",
    items: [
      { q: "Where exactly are you?", a: "We’re on the High Street (the B1383) in Littlebury, a mile and a half north-west of Saffron Walden and a mile from Audley End House. There’s a map and directions on our Contact page." },
      { q: "How do I get to you by car?", a: "Head for the High Street (B1383) in Littlebury. The M11 (junction 9) is about three miles away." },
      { q: "How do I get to you by public transport?", a: "Audley End railway station is about two miles away, with direct trains from London Liverpool Street (from about 55 minutes) and Cambridge (about 20 minutes). It’s a short taxi ride, or around a 45-minute walk." },
    ],
  },
];
