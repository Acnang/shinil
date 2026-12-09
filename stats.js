// 5등급제 상대평가: 누적 비율 10 / 34 / 66 / 90 / 100 (%)
export const CUM_PCT = [10, 34, 66, 90, 100];

// scores: number[] → 통계와 등급컷
// cuts[k] = (k+1)등급이 되기 위한 최저 점수(이상). 5등급은 나머지 전부.
export function computeStats(scores) {
  const n = scores.length;
  if (n === 0) return { n: 0, avg: null, max: null, min: null, median: null, cuts: [null, null, null, null], enough: false };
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
    enough: n >= 10,
  };
}

export function gradeOf(score, cuts) {
  for (let i = 0; i < 4; i++) if (cuts[i] != null && score >= cuts[i]) return i + 1;
  return 5;
}

// 같은 점수는 같은 석차(동점 최고 석차)
export function rankOf(score, scores) {
  return scores.filter((x) => x > score).length + 1;
}
