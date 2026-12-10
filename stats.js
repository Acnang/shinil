// 5등급제 상대평가: 누적 비율 10 / 34 / 66 / 90 / 100 (%)
export const CUM_PCT = [10, 34, 66, 90, 100];

export function computeStats(scores) {
  const n = scores.length;
  // 10점 단위 구간 분포 (0~59, 60~69, 70~79, 80~89, 90~100) 및 10점 단위 전체 구간
  const bins = [
    { label: "90~100점", min: 90, max: 100, count: 0 },
    { label: "80~89점", min: 80, max: 89.99, count: 0 },
    { label: "70~79점", min: 70, max: 79.99, count: 0 },
    { label: "60~69점", min: 60, max: 69.99, count: 0 },
    { label: "50~59점", min: 50, max: 59.99, count: 0 },
    { label: "50점 미만", min: 0, max: 49.99, count: 0 },
  ];
  for (const sc of scores) {
    if (sc >= 90) bins[0].count++;
    else if (sc >= 80) bins[1].count++;
    else if (sc >= 70) bins[2].count++;
    else if (sc >= 60) bins[3].count++;
    else if (sc >= 50) bins[4].count++;
    else bins[5].count++;
  }

  if (n === 0) return { n: 0, avg: null, max: null, min: null, median: null, cuts: [null, null, null, null], bins, enough: false };
  const s = [...scores].sort((a, b) => b - a);
  const sum = s.reduce((a, b) => a + b, 0);
  const cuts = CUM_PCT.slice(0, 4).map((pct) => s[Math.ceil((n * pct) / 100) - 1]);
  const mid = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  return {
    n,
    avg: Math.round((sum / n) * 100) / 100,
    max: s[0],
    min: s[n - 1],
    median: mid,
    cuts,
    bins,
    enough: n >= 10,
  };
}

export function gradeOf(score, cuts) {
  for (let i = 0; i < 4; i++) if (cuts[i] != null && score >= cuts[i]) return i + 1;
  return 5;
}

export function rankOf(score, scores) {
  return scores.filter((x) => x > score).length + 1;
}
