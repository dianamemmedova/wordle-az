export const WORDS: string[] = [
  'BADAM', 'ÇINAR', 'DƏNİZ', 'ƏSMƏR', 'GƏLİN',
  'GÖZƏL', 'HAQQLI', 'İŞIQL', 'KAMAN', 'KƏNAR',
  'LALƏR', 'MEŞƏK', 'NAXIŞ', 'PƏRDƏ', 'QALAQ',
  'RƏNGL', 'SƏMAI', 'TORPА', 'VƏTƏN', 'XALÇA',
  'YAĞIŞ', 'ZƏFƏR', 'AŞIQL', 'ÇAYIR', 'ƏSƏRD',
  'GƏNCL', 'HİSSƏ', 'İLAHİ', 'KƏSƏR', 'MEYVƏ',
  'NƏFƏS', 'QALIN', 'RƏVAN', 'SƏRIN', 'TAPAN',
  'UZAQD', 'VURĞU', 'XƏYAL', 'YENID', 'ZAMAN',
  'ABIDE', 'BAXAN', 'ÇEVIK', 'DUMAN', 'ƏZƏLI',
  'FIDAN', 'GÖZÜM', 'HƏYAT', 'İNSAN', 'KÖNÜL'
];
export const VALID_WORDS: string[] = [...WORDS];

export function getRandomWord(): string {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}