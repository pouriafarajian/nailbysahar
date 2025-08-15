// components/brand.js
export const BRAND = {
  name: "Nail by Sahar",
  phone: "+31 6 12 34 56 78",
  instagram: "https://instagram.com/nailbysahar",
  address: "Amsterdam, Netherlands",
  bookingUrl: "https://saharnail.simplybook.it/v2/#book",
};

export const T = {
  en: {
    nav: { services: "Services", pricing: "Pricing", about: "About", contact: "Contact", book: "Book Online" },
    hero: {
      title: "Minimal, Elegant & Long-Lasting Nails",
      subtitle: "Book your appointment online in seconds.",
      addressLine: (addr, phone) => `${addr} • Phone: ${phone}`,
      switch: "NL",
    },
    booking: { title: "Book Online" },
    services: {
      title: "Services",
      items: ["Gel/Builder Extension", "Russian Manicure", "Gel Polish"],
    },
    pricing: {
      title: "Pricing",
      rows: [
        ["Manicure + Gel Polish", "€45"],
        ["Gel Extensions (Natural)", "€65"],
        ["Gel Infill", "€55"],
      ],
    },
    about: {
      title: "About",
      text:
        "I’m Sahar, a nail artist specializing in minimal and elegant styles. Quality materials and hygiene are my top priorities, ensuring a natural and long-lasting result.",
    },
    contact: { title: "Contact", address: "Address", phone: "Phone", insta: "Instagram" },
    footer: { privacy: "Privacy", terms: "Terms" },
  },

  nl: {
    nav: { services: "Diensten", pricing: "Prijzen", about: "Over", contact: "Contact", book: "Online Boeken" },
    hero: {
      title: "Minimalistische, Elegante & Duurzame Nagels",
      subtitle: "Boek uw afspraak online in enkele seconden.",
      addressLine: (addr, phone) => `${addr} • Telefoon: ${phone}`,
      switch: "EN",
    },
    booking: { title: "Online Boeken" },
    services: {
      title: "Diensten",
      items: ["Gel-/Buildernagels", "Russische Manicure", "Gellak"],
    },
    pricing: {
      title: "Prijzen",
      rows: [
        ["Manicure + Gellak", "€45"],
        ["Gelverlenging (Natuurlijk)", "€65"],
        ["Nabehandeling Gel", "€55"],
      ],
    },
    about: {
      title: "Over",
      text:
        "Ik ben Sahar, een nagelstyliste gespecialiseerd in minimalistische en elegante stijlen. Materialen van hoge kwaliteit en hygiëne hebben de hoogste prioriteit voor een natuurlijk en duurzaam resultaat.",
    },
    contact: { title: "Contact", address: "Adres", phone: "Telefoon", insta: "Instagram" },
    footer: { privacy: "Privacy", terms: "Voorwaarden" },
  },
};
