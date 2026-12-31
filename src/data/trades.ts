/** Eight trades, each with its own visiting card. The first eight lines a printer offers, and five people who pick the card up. */
export type Person = { who: string; say: string; en: string; need: string; page: string };
export type Trade = {
  slug: string; name: string; sample: string; head: string; button: string;
  /** Card stock, printing ink, and the counter it lies on. */
  stock: string; ink: string; desk: string;
  lines: Record<string, string>;
  people: Person[];
  /** Words for the ready texts. */
  does: string; asks: string; send: string[];
};

export const LETTERS = "abcdefgh";
export const ROOM = 4;

const lines = (...all: string[]) => Object.fromEntries(all.map((l, i) => [LETTERS[i], l]));
const p = (who: string, say: string, en: string, need: string, page: string): Person => ({ who, say, en, need, page });

export const trades: Trade[] = [
  {
    slug: "dental", name: "Dental clinic", sample: "Your dental clinic", head: "Treatments, visits and a time to come", button: "Ask for a time",
    stock: "#eaf2f7", ink: "#1b4763", desk: "#c3d5e1",
    lines: lines("Phone number", "WhatsApp number", "Timings and weekly off", "Dentist's name and degree", "Price of a check-up", "Landmark near you", "A smiling tooth", "Fax number"),
    people: [
      p("A man holding his jaw", "Aaj Sunday hai. Dard ho raha hai, khula hai?", "It is Sunday and it hurts. Are you open?", "c", "Sunday timings, or the number to use when you are shut."),
      p("A student counting money", "Check-up ka kitna lagega?", "How much is a check-up?", "be", "The check-up price, and what it includes."),
      p("An office worker", "Kal 6 baje ka time milega?", "Can I come at 6 tomorrow?", "ab", "A form that asks for a day and a time."),
      p("A mother with a scared child", "Doctor kaun hai? Bachche se pyaar se baat karte hain?", "Who is the dentist? Are they gentle with children?", "d", "The dentist's name, degree and a line about first visits."),
      p("A patient in an auto", "Auto wale ko kya bolun, kahan utarna hai?", "What do I tell the auto driver?", "f", "The landmark in words a driver knows, and a map."),
    ],
    does: "check-ups, cleaning, fillings, root canals and braces", asks: "naam, takleef aur kis din aana hai",
    send: ["Dentist's name, degree and registration number", "Timings for each day, Sunday too", "Treatments you do, and how many visits each takes", "Prices you are happy to show", "Clinic photos without patients", "Landmark and Google Maps link"],
  },
  {
    slug: "clinic", name: "Clinic", sample: "Your clinic", head: "Doctor, timings and the way there", button: "Book a visit",
    stock: "#e8f1ec", ink: "#123d36", desk: "#c5d8ce",
    lines: lines("Phone number", "WhatsApp number", "Timings and weekly off", "Doctor's name and degree", "Consultation fee", "Landmark near you", "“Care you can trust”", "Email address"),
    people: [
      p("A son, 8:40 at night", "Papa ko bukhar hai. Abhi khula hai kya?", "Father has a fever. Are you open now?", "c", "Today's timings at the top, with the weekly off day."),
      p("A mother who does not type", "Main toh phone hi karti hoon.", "I only make phone calls.", "a", "A call button that stays in reach of the thumb."),
      p("A patient with a blood report", "Report ki photo bhejni hai.", "I want to send a photo of my report.", "b", "A WhatsApp button that opens with the first line written."),
      p("A family lost in the lane", "Gali mein aa gaye, clinic dikh nahi raha.", "We are in the lane but cannot see the clinic.", "bf", "A map, the landmark and a photo of the board."),
      p("Someone new to the area", "Doctor kaun hain? MD hain?", "Who is the doctor? What is the degree?", "d", "The doctor's name, degree and registration number."),
    ],
    does: "general consultations, follow-up visits and health advice", asks: "patient ka naam aur takleef",
    send: ["Doctor's name, degree and registration number", "Timings for each day and the weekly off", "Consultation fee, if you want it shown", "Services you offer, in your own words", "A photo of the board from the road", "Landmark and Google Maps link"],
  },
  {
    slug: "coaching", name: "Coaching centre", sample: "Your coaching centre", head: "Classes, batches and a demo", button: "Book a demo class",
    stock: "#f8e9b4", ink: "#26356f", desk: "#dcc67a",
    lines: lines("Phone number", "WhatsApp number", "Batch timings", "Classes and subjects", "Monthly fee", "Landmark near you", "“Success guaranteed”", "Topper photos"),
    people: [
      p("A father after work", "Class 9 ka maths padhate ho?", "Do you teach class 9 maths?", "d", "A list of classes and subjects, one line each."),
      p("A mother planning the day", "School 3 baje chhut-ta hai. Uske baad batch hai?", "School ends at 3. Is there a batch after that?", "c", "Batch timings in a table a parent can photograph."),
      p("A parent in a meeting", "Fees kitni hai? Abhi call nahi kar sakta.", "What is the fee? I cannot call now.", "be", "The fee, or a button to ask for it by message."),
      p("A parent whose daughter walks", "Beti akeli aayegi. Main road ke paas hai?", "She will come alone. Is it near the main road?", "f", "The landmark, a map and a photo of the entrance."),
      p("A student who is not sure", "Pehle ek demo class mil sakti hai?", "Can I try one class first?", "ab", "A demo class button with the days it runs."),
    ],
    does: "tuition and exam batches for school students", asks: "bachche ki class aur subject",
    send: ["Classes, subjects and boards you teach", "Batch timings and how many students in each", "Fee, or how you want parents to ask", "Teachers' names and what they teach", "Results you can prove, with permission from the family", "Landmark and a photo of the entrance"],
  },
  {
    slug: "salon", name: "Salon", sample: "Your salon", head: "Services, rates and free times", button: "Book a slot",
    stock: "#f1e2cf", ink: "#6a3d1f", desk: "#d3b591",
    lines: lines("Phone number", "Instagram name", "Timings and weekly off", "Rates of common services", "For women, men or both", "Landmark near you", "A pair of scissors", "“Since 2009”"),
    people: [
      p("A regular, on a Tuesday", "Aaj Mangalwar hai. Band toh nahi?", "It is Tuesday. Are you shut?", "c", "The weekly off, and festival days when you are open."),
      p("A college student", "Haircut ka rate kya hai?", "What does a haircut cost?", "d", "A rate list that you can change yourself."),
      p("A husband waiting outside", "Ladkon ka bhi hota hai?", "Do you do men's hair too?", "de", "Separate lists for women and men."),
      p("A bride's sister", "Pehle kaam ki photo dekhni hai.", "I want to see your work first.", "b", "Photos of your own work, shown with permission."),
      p("Someone ten minutes away", "Abhi aaun toh kitna wait hai?", "If I come now, how long is the wait?", "a", "A button to ask for a time before leaving home."),
    ],
    does: "haircuts, colour, facials and bridal make-up", asks: "service aur kaunsa time chahiye",
    send: ["Services and rates, for women and men", "Timings and weekly off", "Names of the people who cut and colour", "5 photos of your own work, with permission", "Bridal packages, if you do them", "Landmark and Google Maps link"],
  },
  {
    slug: "restaurant", name: "Restaurant", sample: "Your restaurant", head: "Menu, prices and a table", button: "Save a table",
    stock: "#8a3122", ink: "#ffeed6", desk: "#e2b796",
    lines: lines("Phone number", "Menu with prices", "Timings", "Veg or non-veg", "Delivery area", "Landmark near you", "“Tasty and hygienic”", "A chef's hat"),
    people: [
      p("A family with a grandmother", "Pure veg hai?", "Is it pure veg?", "bd", "Veg and non-veg marked against each dish."),
      p("Friends after a late film", "Raat 11 baje khula milega?", "Will you be open at 11 tonight?", "c", "Kitchen closing time, not only shop timings."),
      p("An office group", "Thali kitne ki hai?", "How much is a thali?", "b", "The menu as a page, not a photo that needs zooming."),
      p("Someone at home, phone busy", "Number busy hai. Sector 12 mein bhejoge?", "The line is busy. Do you deliver to Sector 12?", "e", "The areas you deliver to, and the smallest order."),
      p("An uncle with a birthday", "15 log hain. Table rok do.", "We are 15. Please hold a table.", "a", "A form that asks for guests, day and time."),
    ],
    does: "meals, home delivery and party orders", asks: "kitne log, kis din aur kitne baje",
    send: ["The menu with today's prices", "Which dishes are veg, Jain or can be made so", "Kitchen timings and weekly off", "Delivery areas and the smallest order", "5 photos of your own food", "Landmark and parking"],
  },
  {
    slug: "gym", name: "Gym", sample: "Your gym", head: "Plans, batches and one free look", button: "Ask for a trial",
    stock: "#2a301f", ink: "#dfe7a6", desk: "#bcc497",
    lines: lines("Phone number", "WhatsApp number", "Timings", "Monthly fee", "Women's batch", "Landmark near you", "A bodybuilder", "“No pain, no gain”"),
    people: [
      p("Someone with a 9 o'clock job", "Subah 5:30 baje khulta hai?", "Do you open at 5:30 in the morning?", "c", "Opening time for each day, holidays too."),
      p("A woman joining alone", "Ladies batch hai?", "Is there a women's batch?", "e", "Women's batch timings and the trainer's name."),
      p("A student", "Mahine ka kitna hai?", "How much is a month?", "d", "Fee for a month, three months and a year."),
      p("A beginner", "Ek din dekh kar decide karun?", "Can I come one day and then decide?", "ab", "What a trial day costs and what to bring."),
      p("Someone in a meeting", "Call nahi le sakta. Details bhej do.", "I cannot take a call. Send me the details.", "b", "Everything on one link you can send."),
    ],
    does: "weight training, cardio and group classes", asks: "subah ya shaam, aur kab se shuru karna hai",
    send: ["Timings for each day, holidays too", "Fee for a month, a quarter and a year", "Women's batch timings, if you run one", "Trainers' names and certificates", "Photos of the floor, without members", "What a trial day includes"],
  },
  {
    slug: "hotel", name: "Hotel", sample: "Your hotel", head: "Rooms, prices and dates", button: "Ask for a room",
    stock: "#22335f", ink: "#f3e3ba", desk: "#b5bfd8",
    lines: lines("Phone number", "Map code to scan", "Check-in and check-out time", "Room price", "Parking", "Fax number", "“A home away from home”", "Three gold stars"),
    people: [
      p("A traveller on a late train", "Train raat 2 baje aayegi. Check-in milega?", "My train comes at 2 am. Can I check in?", "ac", "Check-in hours, and whom to call late at night."),
      p("A guest with a driver", "Driver ko location bhejni hai.", "I need to send the driver your location.", "b", "A map link that opens in one tap."),
      p("A family with a car", "Gaadi kahan lagegi?", "Where do I park?", "e", "How many cars fit, and if it is inside."),
      p("A couple planning a weekend", "Do log, ek raat. Kitna?", "Two people, one night. How much?", "d", "Price by room, with tax and breakfast spelled out."),
      p("Someone with a noon meeting", "Checkout 10 baje hai ya 12?", "Is check-out at 10 or 12?", "c", "Check-out time, and the charge for staying longer."),
    ],
    does: "rooms for families, work trips and events", asks: "kis din se kis din tak, aur kitne log",
    send: ["Room types with real photos of each", "Price by room, with tax and breakfast", "Check-in and check-out time", "Parking, lift and power backup", "Rules on ID, visitors and pets", "Google Maps link and distance from the station"],
  },
  {
    slug: "property", name: "Property office", sample: "Your property office", head: "Areas, listings and a visit", button: "Ask for a visit",
    stock: "#dedacb", ink: "#2d4a4d", desk: "#b4bcae",
    lines: lines("Phone number", "WhatsApp number", "Areas you work in", "Rent, sale or both", "RERA number", "Office address", "“Your dream home”", "A city skyline"),
    people: [
      p("A family moving house", "Is area mein 2 BHK karte ho?", "Do you have 2 BHK homes in this area?", "c", "The areas and societies you know well."),
      p("A tenant", "Sirf rent chahiye, kharidna nahi.", "I want to rent, not buy.", "d", "Rent and sale on separate lists."),
      p("A buyer in another city", "Flat ki photo bhej do.", "Send me photos of the flat.", "b", "Listings with photos, taken down once gone."),
      p("Someone cheated before", "Registered ho? Number check karna hai.", "Are you registered? I want to check the number.", "e", "Your RERA number as text that can be copied."),
      p("An office worker", "Sunday ko dikha sakte ho?", "Can you show it on Sunday?", "ab", "A form for a visit, with the day and budget."),
    ],
    does: "homes and offices for rent and sale", asks: "area, budget aur rent ya kharidna",
    send: ["Areas and societies you work in", "RERA number", "5 current listings with photos", "Whether you do rent, sale or both", "Your fee, in one line", "Office address and visiting hours"],
  },
];

export const trade = (slug: string) => trades.find((t) => t.slug === slug);

/** Four different letters in order, such as "abcd". Anything else is not a card. */
export const isCard = (code: string) => /^[a-h]{4}$/.test(code) && code[0] < code[1] && code[1] < code[2] && code[2] < code[3];
export const calls = (person: Person, code: string) => [...person.need].some((l) => code.includes(l));
export const score = (t: Trade, code: string) => t.people.filter((one) => calls(one, code)).length;

/** Ready texts. Square brackets mark what only the owner knows. */
export function takes(t: Trade, name: string, city: string): [title: string, where: string, text: string][] {
  const [who, place] = [name || "[your business name]", city || "[your area]"];
  return [
    ["Google listing description", "Google Business Profile, Edit profile, Description", `${who} is a ${t.name.toLowerCase()} in ${place}. We offer ${t.does}. Open [days] from [time] to [time], closed on [day]. You will find us near [landmark]. Call or send a WhatsApp message before you come.`],
    ["WhatsApp away message", "WhatsApp Business, Tools, Away message", `Namaste, ${who} mein aapka swagat hai. Abhi hum band hain, subah [time] baje jawab denge. Tab tak ${t.asks} likh dijiye. Pata: [landmark], ${place}.`],
    ["List to fill before anyone builds your page", "Send it to whoever makes the website, us or anyone else", `Website content for ${who}, ${place}\n${t.send.map((s) => `- ${s}:`).join("\n")}`],
  ];
}
