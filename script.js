// Navigasi Tab
function switchTab(tabId, btnElement) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    btnElement.classList.add('active');
}

// Toggle Input Manual vs CSV
function toggleInputMode() {
    const mode = document.querySelector('input[name="mode"]:checked').value;
    document.getElementById('manual-input-group').style.display = mode === 'manual' ? 'block' : 'none';
    document.getElementById('csv-input-group').style.display = mode === 'csv' ? 'block' : 'none';
}

// ================= LOGIKA MODUL 1: STATISTIK DESKRIPTIF =================
function muatContohStatistik() {
    document.querySelector('input[value="manual"]').checked = true;
    toggleInputMode();
    document.getElementById('data-input').value = "45, 50, 52, 55, 58, 60, 60, 62, 65, 68, 70, 72, 75, 120";
}

function prosesStatistik() {
    const mode = document.querySelector('input[name="mode"]:checked').value;

    if (mode === 'manual') {
        const rawText = document.getElementById('data-input').value;
        const numbers = rawText.split(/[\s,;]+/).map(Number).filter(n => !isNaN(n) && rawText.trim() !== "");
        if (numbers.length < 2) {
            alert("Masukkan minimal 2 angka yang valid!");
            return;
        }
        hitungDanTampilkanStatistik(numbers);
    } else {
        const fileInput = document.getElementById('csv-file');
        if (!fileInput.files.length) {
            alert("Pilih file CSV terlebih dahulu!");
            return;
        }
        Papa.parse(fileInput.files[0], {
            complete: function(results) {
                let numbers = [];
                results.data.forEach(row => {
                    row.forEach(cell => {
                        const val = parseFloat(cell);
                        if (!isNaN(val)) numbers.push(val);
                    });
                });
                if (numbers.length < 2) {
                    alert("File CSV tidak memiliki cukup data numerik!");
                    return;
                }
                hitungDanTampilkanStatistik(numbers);
            }
        });
    }
}

function hitungKuartil(sortedArr, q) {
    const pos = (sortedArr.length - 1) * q;
    const base = Math.floor(pos);
    const rest = pos - base;
    if (sortedArr[base + 1] !== undefined) {
        return sortedArr[base] + rest * (sortedArr[base + 1] - sortedArr[base]);
    } else {
        return sortedArr[base];
    }
}

function hitungDanTampilkanStatistik(data) {
    const sorted = [...data].sort((a, b) => a - b);
    const n = sorted.length;
    const sum = sorted.reduce((acc, val) => acc + val, 0);
    const mean = sum / n;

    // Median
    const mid = Math.floor(n / 2);
    const median = n % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;

    // Modus
    const freqMap = {};
    let maxFreq = 0;
    sorted.forEach(val => {
        freqMap[val] = (freqMap[val] || 0) + 1;
        if (freqMap[val] > maxFreq) maxFreq = freqMap[val];
    });
    let modus = Object.keys(freqMap).filter(k => freqMap[k] === maxFreq);
    const modusText = maxFreq === 1 ? "Tidak ada modus" : modus.join(", ");

    // Min, Max, Range
    const min = sorted[0];
    const max = sorted[n - 1];
    const range = max - min;

    // Varians & Standar Deviasi (Sampel)
    const variance = sorted.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / (n - 1);
    const stdDev = Math.sqrt(variance);

    // Q1, Q3, IQR, Outlier
    const q1 = hitungKuartil(sorted, 0.25);
    const q3 = hitungKuartil(sorted, 0.75);
    const iqr = q3 - q1;
    const lowerBound = q1 - 1.5 * iqr;
    const upperBound = q3 + 1.5 * iqr;
    const outliers = sorted.filter(val => val < lowerBound || val > upperBound);
    const outlierText = outliers.length > 0 ? outliers.join(", ") : "Tidak ada";

    // Render 14 Metrik ke Grid
    const metrics = [
        { label: "1. Jumlah Data (n)", value: n },
        { label: "2. Total Nilai (Σx)", value: sum.toFixed(2) },
        { label: "3. Mean (Rata-rata)", value: mean.toFixed(2) },
        { label: "4. Median", value: median.toFixed(2) },
        { label: "5. Modus", value: modusText },
        { label: "6. Nilai Minimum", value: min },
        { label: "7. Nilai Maksimum", value: max },
        { label: "8. Range (Jangkauan)", value: range.toFixed(2) },
        { label: "9. Varians (Sampel)", value: variance.toFixed(2) },
        { label: "10. Standar Deviasi", value: stdDev.toFixed(2) },
        { label: "11. Kuartil 1 (Q1)", value: q1.toFixed(2) },
        { label: "12. Kuartil 3 (Q3)", value: q3.toFixed(2) },
        { label: "13. Interquartile Range (IQR)", value: iqr.toFixed(2) },
        { label: "14. Deteksi Outlier", value: outlierText }
    ];

    const gridEl = document.getElementById('stats-grid');
    gridEl.innerHTML = metrics.map(m => `
        <div class="stat-item">
            <span>${m.label}</span>
            <strong>${m.value}</strong>
        </div>
    `).join('');

    document.getElementById('hasil-statistik').style.display = 'block';

    // Render Grafik dengan Plotly.js
    Plotly.newPlot('boxplot-chart', [{
        y: sorted,
        type: 'box',
        name: 'Distribusi Data',
        boxpoints: 'outliers',
        marker: { color: '#1e40af' }
    }], { margin: { t: 20, b: 30, l: 40, r: 20 } });

    Plotly.newPlot('histogram-chart', [{
        x: sorted,
        type: 'histogram',
        marker: { color: '#3b82f6' }
    }], { margin: { t: 20, b: 30, l: 40, r: 20 }, xaxis: { title: 'Nilai' }, yaxis: { title: 'Frekuensi' } });
}

// ================= LOGIKA MODUL 2A: PROBABILITAS DASAR =================
function muatContohDasar() {
    document.getElementById('prob-a').value = 0.3;
    document.getElementById('prob-b').value = 0.4;
    document.getElementById('kondisi-kejadian').value = 'saling_lepas';
    hitungProbabilitasDasar();
}

function hitungProbabilitasDasar() {
    const pA = parseFloat(document.getElementById('prob-a').value);
    const pB = parseFloat(document.getElementById('prob-b').value);
    const kondisi = document.getElementById('kondisi-kejadian').value;

    if (isNaN(pA) || isNaN(pB) || pA < 0 || pA > 1 || pB < 0 || pB > 1) {
        alert("Masukkan nilai probabilitas antara 0 dan 1!");
        return;
    }

    const pNotA = 1 - pA;
    const pNotB = 1 - pB;
    let pIrisan = 0;
    let pGabungan = 0;
    let keterangan = "";

    if (kondisi === 'saling_lepas') {
        pIrisan = 0;
        pGabungan = pA + pB;
        keterangan = "Karena kejadian saling lepas, P(A ∩ B) = 0 dan P(A ∪ B) = P(A) + P(B).";
    } else {
        pIrisan = pA * pB;
        pGabungan = pA + pB - pIrisan;
        keterangan = "Karena kejadian independen, P(A ∩ B) = P(A) × P(B) dan P(A ∪ B) = P(A) + P(B) - P(A ∩ B).";
    }

    const outEl = document.getElementById('output-prob-dasar');
    outEl.style.display = 'block';
    outEl.innerHTML = `
        <p><strong>Probabilitas Kejadian A — P(A):</strong> ${pA.toFixed(4)}</p>
        <p><strong>Probabilitas Komplemen A — P(A'):</strong> ${pNotA.toFixed(4)}</p>
        <p><strong>Probabilitas Irisan — P(A ∩ B):</strong> ${pIrisan.toFixed(4)}</p>
        <p><strong>Probabilitas Gabungan — P(A ∪ B):</strong> ${Math.min(1, pGabungan).toFixed(4)}</p>
        <p><em>Catatan: ${keterangan}</em></p>
    `;
}

// ================= LOGIKA MODUL 2B: TEOREMA BAYES =================
function muatContohBayes() {
    document.getElementById('prior-p').value = 8;
    document.getElementById('sens-p').value = 92;
    document.getElementById('fp-p').value = 3;
    hitungBayes();
}

function hitungBayes() {
    const prior = parseFloat(document.getElementById('prior-p').value) / 100;
    const sens = parseFloat(document.getElementById('sens-p').value) / 100;
    const fp = parseFloat(document.getElementById('fp-p').value) / 100;

    if (isNaN(prior) || isNaN(sens) || isNaN(fp) || prior < 0 || prior > 1 || sens < 0 || sens > 1 || fp < 0 || fp > 1) {
        alert("Pastikan semua nilai persentase berada di antara 0% hingga 100%!");
        return;
    }

    const priorNotA = 1 - prior;
    // Probabilitas total kejadian B (misal: email ditandai sistem)
    const pB = (sens * prior) + (fp * priorNotA);
    // Probabilitas bersyarat P(A|B) dengan Teorema Bayes
    const pAGivenB = (sens * prior) / pB;

    const outEl = document.getElementById('output-bayes');
    outEl.style.display = 'block';
    outEl.innerHTML = `
        <p><strong>1. Probabilitas Total Kondisi Positif / Ditandai — P(B):</strong> ${(pB * 100).toFixed(2)}% (${pB.toFixed(4)})</p>
        <p><strong>2. Probabilitas Bersyarat (Teorema Bayes) — P(A|B):</strong> ${(pAGivenB * 100).toFixed(2)}% (${pAGivenB.toFixed(4)})</p>
        <hr style="margin: 0.75rem 0; border: 0; border-top: 1px solid #bfdbfe;">
        <p><strong>Interpretasi Hasil:</strong> Apabila sistem mendeteksi atau memberikan tanda positif pada suatu kejadian, peluang kejadian tersebut benar-benar valid (True Event) adalah sebesar <strong>${(pAGivenB * 100).toFixed(2)}%</strong>.</p>
    `;
}