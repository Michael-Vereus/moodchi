export const KINDS = ['kucing', 'anjing', 'hamster', 'gecko'];
export const KIND_COLORS = ['bg-orange-200', 'bg-stone-300', 'bg-amber-200', 'bg-lime-200'];
export const MOODS = ['Senang', 'Tenang', 'Biasa', 'Sedih', 'Marah', 'Lelah'];
export const MOOD_COLORS = ['border-sun', 'border-mint', 'border-aqua', 'border-lilac', 'border-coral', 'border-pink'];
export const TIPS = ['Jalan santai 10 menit sambil dengar lagu favorit', 'Baca beberapa halaman buku', 'Rapikan satu sudut meja', 'Tulis perasaanmu 5 menit', 'Tarik napas pelan selama 2 menit', 'Minum air, lalu rebahan sebentar'];
export const LABEL = { sehat: 'Sehat', lemas: 'Lemas', beku: 'Beku', mati: 'Mati' };
export const NAV_ITEMS = ['Beranda', 'To-do', 'Quiz', 'Teman', 'Badge', 'Toko'];
export const BADGE_NAMES = ['Wood', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];
export const ACCESSORIES = [
  { name: 'Topi pesta', color: 'bg-grape', slot: 'head', place: { top: -14, left: 30, width: 40 } },
  {
    name: 'Kacamata', color: 'bg-aqua', slot: 'face', place: {
      kucing: { top: 26.6, left: 25.9, width: 47 },
      anjing: { top: 20.9, left: 26, width: 46 },
      hamster: { top: 19.7, left: 25.9, width: 47 },
      gecko: { top: 14.1, left: 23.9, width: 49.2 },
    },
  },
  {
    name: 'Topeng Opera', color: 'bg-coral', slot: 'face', place: {
      kucing: { top: 18.6, left: 15.8, width: 66 },
      anjing: { top: 12.4, left: 15.3, width: 66 },
      hamster: { top: 11.6, left: 15.8, width: 66 },
      gecko: { top: 7, left: 14.9, width: 66 },
    },
  },
  { name: 'Mahkota', color: 'bg-sun', slot: 'head', place: { top: -10, left: 25, width: 50 } },
  {
    name: 'Topi kelinci', color: 'bg-pink', slot: 'head', place: {
      kucing: { top: -11.8, left: 26, width: 48 },
      anjing: { top: -9.2, left: 25.6, width: 48 },
      hamster: { top: -10.5, left: 26, width: 48 },
      gecko: { top: -12.9, left: 25.1, width: 48 },
    },
  },
  { name: 'Bunga matahari', color: 'bg-sun', slot: 'head', place: { top: -14, left: 25, width: 44 } },
  {
    name: 'Sayap peri', color: 'bg-aqua', slot: 'back', behind: true, place: {
      kucing: { top: 37.5, left: -10, width: 120 },
      anjing: { top: 31.4, left: -10, width: 120 },
      hamster: { top: 30.6, left: -10, width: 120 },
      gecko: { top: 25.9, left: -10, width: 120 },
    },
  },
  {
    name: 'Syal pelangi', color: 'bg-mint', slot: 'neck', place: {
      kucing: { top: 55.3, left: 19.8, width: 60 },
      anjing: { top: 49.1, left: 19.4, width: 60 },
      hamster: { top: 48.3, left: 19.8, width: 60 },
      gecko: { top: 43.6, left: 18.9, width: 60 },
    },
  },
];
export const wornList = worn => [...new Set(
  String(worn ?? '').split(',').filter(Boolean).map(Number).filter(i => Number.isInteger(i) && ACCESSORIES[i]),
)].sort((a, b) => a - b);
export const ACCESSORY_NAMES = ACCESSORIES.map(item => item.name);
export const ACCESSORY_COLORS = ACCESSORIES.map(item => item.color);
export const ACCESSORY_SLOTS = ACCESSORIES.map(item => item.slot);
export const SOS_CONTACTS = [['Healing119 (Kemenkes)', '119 ext 8', '119'], ['Darurat medis', '119', '119'], ['Halo Kemenkes', '1500-567', '1500567']];
export const REMINDER_HOURS = [8, 10, 12, 15, 20];
