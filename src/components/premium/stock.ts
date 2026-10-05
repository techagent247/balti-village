// Free-licence stock media (Mixkit videos, Unsplash photos). Swap for the restaurant's own footage/photos when supplied.
const u = (id: string, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;
const v = (id: number) => `https://assets.mixkit.co/videos/${id}/${id}-720.mp4`;

export const stockVideo = {
  spicesMarket: v(32058),
  chiliPowder: v(28392),
  spiceTags: v(32024),
  wokFire: v(47555),
  kitchenTeam: v(15875),
  chefCooking: v(39535),
  waiterServing: v(4672),
  diningRoom: v(29050),
  eveningBar: v(4043),
  garlicFall: v(28391),
  panSizzle: v(49231),
  chefPlating: v(13258),
  carving: v(47410),
  plated: v(32457),
};

export const stockPhoto = {
  curry: u("photo-1585937421612-70a008356fbe"),
  curry2: u("photo-1565557623262-b51c2513a641"),
  curry3: u("photo-1631452180539-96aca7d48617"),
  butterChicken: u("photo-1603894584373-5ac82b2ae398"),
  butterChicken2: u("photo-1588166524941-3bf61a9c41db"),
  tikka: u("photo-1599487488170-d11ec9c172f0"),
  biryani: u("photo-1589302168068-964664d93dc0"),
  biryani2: u("photo-1563379091339-03b21ab4a4f8"),
  biryani3: u("photo-1631515243349-e0cb75fb8d3a"),
  dal: u("photo-1626500155537-93690c24099e"),
  dal2: u("photo-1564329494258-3f72215ba175"),
  naan: u("photo-1697155406014-04dc649b0953"),
  naan2: u("photo-1640625314547-aee9a7696589"),
  samosa: u("photo-1601050690597-df0568f70950"),
  samosa2: u("photo-1601050690117-94f5f6fa8bd7"),
  tandoori: u("photo-1617692855027-33b14f061079"),
  tandoori2: u("photo-1727280376746-b89107a5b0df"),
  kebab: u("photo-1555939594-58d7cb561ad1"),
  kebab2: u("photo-1603360946369-dc9bb6258143"),
  prawn: u("photo-1620894580123-466ad3a0ca06"),
  korma: u("photo-1603496987351-f84a3ba5ec85"),
  saag: u("photo-1589647363585-f4a7d3877b10"),
  paneer: u("photo-1666001120694-3ebe8fd207be"),
  lambChop: u("photo-1628543108325-1c27cd7246b3"),
  interior: u("photo-1582228096960-7f5d2ec4aa8e"),
  interior2: u("photo-1598626141902-de09a01586d7"),
};

const byKeyword: [RegExp, string][] = [
  [/biry|biri|pulao|rice/i, stockPhoto.biryani],
  [/tandoor|grill|tikka|shashlik/i, stockPhoto.tandoori],
  [/kebab|seekh|starter|appet|bhaji/i, stockPhoto.kebab],
  [/samosa|snack|chaat|street|side|sundr/i, stockPhoto.samosa],
  [/naan|bread|roti|paratha|kati/i, stockPhoto.naan],
  [/veg|dal|daal|paneer|sabzi/i, stockPhoto.dal],
  [/korma|pasanda|butter|masala|mild/i, stockPhoto.butterChicken],
  [/balti|bhuna|jalfrezi|karahi/i, stockPhoto.curry],
  [/madras|vindaloo|phall|hot|pathia|dansak/i, stockPhoto.curry2],
  [/rogan|lamb|special|chef|signature/i, stockPhoto.curry3],
  [/seafood|fish|prawn/i, stockPhoto.prawn],
];
const fallback = [stockPhoto.curry, stockPhoto.biryani2, stockPhoto.kebab2, stockPhoto.naan2, stockPhoto.dal2, stockPhoto.samosa2, stockPhoto.butterChicken, stockPhoto.tandoori2];

/** Pick an appetising photo for a menu category or dish name. */
export function photoFor(name: string, i = 0): string {
  return byKeyword.find(([re]) => re.test(name))?.[1] ?? fallback[i % fallback.length]!;
}
