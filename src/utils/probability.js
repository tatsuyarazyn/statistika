export function hitungProbabilitasDasar(pA, pB, kondisi) {
  if (isNaN(pA) || isNaN(pB) || pA < 0 || pA > 1 || pB < 0 || pB > 1) {
    throw new Error('Masukkan nilai probabilitas antara 0 dan 1!');
  }

  const pNotA = 1 - pA;
  const pNotB = 1 - pB;
  let pIrisan = 0;
  let pGabungan = 0;
  let rumusIrisan = '';
  let rumusGabungan = '';
  let keterangan = '';

  if (kondisi === 'saling_lepas') {
    pIrisan = 0;
    pGabungan = pA + pB;
    rumusIrisan = 'P(A ∩ B) = 0';
    rumusGabungan = 'P(A ∪ B) = P(A) + P(B)';
    keterangan = 'Karena kejadian saling lepas (mutually exclusive), kedua kejadian tidak dapat terjadi secara bersamaan sehingga P(A ∩ B) = 0 dan P(A ∪ B) adalah penjumlahan langsung keduanya.';
  } else {
    pIrisan = pA * pB;
    pGabungan = pA + pB - pIrisan;
    rumusIrisan = 'P(A ∩ B) = P(A) × P(B)';
    rumusGabungan = 'P(A ∪ B) = P(A) + P(B) - P(A ∩ B)';
    keterangan = 'Karena kejadian independen (saling bebas), terjadinya A tidak mempengaruhi terjadinya B, sehingga peluang irisan adalah hasil kali peluang keduanya.';
  }

  return {
    pA,
    pB,
    pNotA,
    pNotB,
    pIrisan,
    pGabungan: Math.min(1, pGabungan),
    rumusIrisan,
    rumusGabungan,
    keterangan,
    kondisiLabel: kondisi === 'saling_lepas' ? 'Saling Lepas (Mutually Exclusive)' : 'Independen (Saling Bebas)',
  };
}

export function hitungBayes(priorPercent, sensPercent, fpPercent) {
  const prior = priorPercent / 100;
  const sens = sensPercent / 100;
  const fp = fpPercent / 100;

  if (
    isNaN(prior) || isNaN(sens) || isNaN(fp) ||
    prior < 0 || prior > 1 ||
    sens < 0 || sens > 1 ||
    fp < 0 || fp > 1
  ) {
    throw new Error('Pastikan semua nilai persentase berada di antara 0% hingga 100%!');
  }

  const priorNotA = 1 - prior;
  // Probabilitas total kejadian B (P(B) = P(B|A)*P(A) + P(B|A')*P(A'))
  const pB = (sens * prior) + (fp * priorNotA);
  if (pB === 0) {
    throw new Error('Probabilitas total P(B) bernilai 0, tidak dapat dihitung.');
  }

  // Teorema Bayes: P(A|B) = (P(B|A)*P(A)) / P(B)
  const pAGivenB = (sens * prior) / pB;

  return {
    prior,
    priorPercent,
    sens,
    sensPercent,
    fp,
    fpPercent,
    priorNotA,
    pB,
    pBPercent: pB * 100,
    pAGivenB,
    pAGivenBPercent: pAGivenB * 100,
    interpretasi: `Apabila sistem mendeteksi atau memberikan tanda positif pada suatu kejadian, peluang kejadian tersebut benar-benar valid (True Event) adalah sebesar ${(pAGivenB * 100).toFixed(2)}%.`,
  };
}
