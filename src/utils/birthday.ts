import { MemoryPairItem } from '../data/siteContent';

export interface ElapsedTimeParts {
  days: string;
  hours: string;
  mins: string;
  secs: string;
}

export interface QuizAnswers {
  ranges: Record<string, number>;
  wishShort: string;
  wishLong: string;
  cakeSummary?: string;
}

export function calculateElapsedTime(startIso: string, now: Date = new Date()): ElapsedTimeParts {
  const start = new Date(startIso);
  const diff = Math.max(0, now.getTime() - start.getTime());
  const totalSecs = Math.floor(diff / 1000);
  const days = Math.floor(totalSecs / 86400);
  const hours = Math.floor((totalSecs % 86400) / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;

  return {
    days: String(days).padStart(4, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

export function buildWhatsAppMessage(answers: QuizAnswers): string {
  const lines = [
    'Assalamu\'alaikum Kak! Ini jawaban ulang tahun ke-16 dari Nelisya Rizkina Putri 🎉🎂',
    'Cimahi, 20 Desember 2010 - Cilacap, 20 Desember 2026',
    '',
    `Keyakinan meraih cita-cita: ${answers.ranges.yakin ?? 50}%`,
    `Semangat di pesantren & SMA: ${answers.ranges.semangat ?? 50}%`,
    `Keberanian mencoba hal baru: ${answers.ranges.berani ?? 50}%`,
    `Kekuatan menghadapi ujian & rindu rumah: ${answers.ranges.kuat ?? 50}%`,
    `Konsistensi ibadah & belajar: ${answers.ranges.konsisten ?? 50}%`,
    `Kesiapan di usia 16 tahun: ${answers.ranges.siap16 ?? 50}%`,
    `Target utama usia 16: ${answers.wishShort || '-'}`,
    `Doa & harapan untuk diri sendiri: ${answers.wishLong || '-'}`,
  ];
  if (answers.cakeSummary) {
    lines.push(`Kue Impian ke-16: ${answers.cakeSummary}`);
  }
  return encodeURIComponent(lines.join('\n'));
}

export const WHATSAPP_NUMBER = '6285122936027';

export function buildWhatsAppUrl(answers: QuizAnswers): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage(answers)}`;
}

export function calculateQuizScore(selectedIndices: number[], correctIndices: number[]): number {
  let score = 0;
  for (let i = 0; i < correctIndices.length; i++) {
    if (selectedIndices[i] === correctIndices[i]) {
      score++;
    }
  }
  return score;
}

export function isBalloonGameWon(popped: number, target: number): boolean {
  return popped >= target;
}

export function resolveCatchEvent(
  currentScore: number,
  isBadItem: boolean,
  targetScore: number
): { score: number; won: boolean } {
  const next = isBadItem ? Math.max(0, currentScore - 1) : currentScore + 1;
  return {
    score: next,
    won: next >= targetScore,
  };
}

export interface MemoryCard {
  id: number;
  pairKey: string;
  emoji: string;
  label: string;
}

export function buildMemoryDeck(
  pairs: MemoryPairItem[],
  rng: () => number = Math.random
): MemoryCard[] {
  const deck: MemoryCard[] = [];
  pairs.forEach((p, idx) => {
    deck.push({ id: idx * 2, pairKey: p.key, emoji: p.emoji, label: p.label });
    deck.push({ id: idx * 2 + 1, pairKey: p.key, emoji: p.emoji, label: p.label });
  });
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = deck[i];
    deck[i] = deck[j];
    deck[j] = tmp;
  }
  return deck;
}
