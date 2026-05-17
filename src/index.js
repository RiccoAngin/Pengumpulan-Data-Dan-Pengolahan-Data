const XLSX =
  require("xlsx");

const readExcel =
  require("./readExcel");

const bruteForce =
  require("./bruteForce");

function cleanData(raw) {

  return raw.map(item => {

    const keys = Object.keys(item);

    const delayKey =
      keys.find(k =>
        k.includes("Delay")
      );

    const startKey =
      keys.find(k =>
        k.includes("Start")
      );

    const totalKey =
      keys.find(k =>
        k.includes("Total ON")
      );

    const suhuKey =
      keys.find(k =>
        k.includes("Suhu minimum")
      );

    const underKey =
      keys.find(k =>
        k.includes("Undershoot")
      );

    return {

      delay:
        Number(
          item[delayKey]
        ),

      startStop:
        Number(
          item[startKey]
            .replace(" Cycle", "")
        ),

      totalOn:
        Number(
          item[totalKey]
            .replace(" Sec", "")
        ),

      suhuMinimum:
        Number(
          item[suhuKey]
            .replace(" °C", "")
            .replace(",", ".")
        ),

      undershoot:
        Number(
          item[underKey]
            .replace(" °C", "")
            .replace(",", ".")
        )

    };

  });

}

function exportToExcel(
  results,
  ranking,
  comparison
) {

  const workbook =
    XLSX.utils.book_new();

  // =====================
  // SHEET EVALUASI
  // =====================

  const resultSheet =
    XLSX.utils.json_to_sheet(
      results
    );

  XLSX.utils.book_append_sheet(
    workbook,
    resultSheet,
    "Evaluasi"
  );

  // =====================
  // SHEET RANKING
  // =====================

  const rankingSheet =
    XLSX.utils.json_to_sheet(
      ranking
    );

  XLSX.utils.book_append_sheet(
    workbook,
    rankingSheet,
    "Ranking"
  );

  // =====================
  // SHEET KOMPARATIF
  // =====================

  const compareSheet =
    XLSX.utils.json_to_sheet(
      comparison
    );

  XLSX.utils.book_append_sheet(
    workbook,
    compareSheet,
    "Komparatif"
  );

  // =====================
  // SAVE FILE
  // =====================

  XLSX.writeFile(
    workbook,
    "./res/hasil_optimasi.xlsx"
  );

}

function main() {

  const raw =
    readExcel(
      "./data/Rekapitulasi Delay Penelitian.xlsx"
    );

  const data =
    cleanData(raw);

  const result =
    bruteForce(data);

  console.table(result.results);

    const ranking =
    result.results

        .filter(item =>
        item.valid
        )

        .sort(
        (a, b) => a.J - b.J
        )

        .map((item, index) => ({
        rank:
            index + 1,

        delay:
            item.delay,

        J:
            item.J,

        startStop:
            item.startStop,

        undershoot:
            item.undershoot
        }));

    console.log(
    "\n=== RANKING OPTIMASI ==="
    );

    console.table(ranking);

  console.log(
    "\n=== HASIL OPTIMAL ==="
  );

  console.log(result.best);

  const baseline =
    result.baseline;

  const optimal =
    result.best;

  console.log(
    "\n=== ANALISIS KOMPARATIF ==="
  );

const comparison = [
    {
      parameter: "Start-Stop",

      baseline:
        baseline.startStop,

      optimal:
        optimal.startStop,

      selisih:
        baseline.startStop -
        optimal.startStop,

      persentase:
        (
          (
            baseline.startStop -
            optimal.startStop
          ) /
          baseline.startStop
        * 100
        ).toFixed(2) + " %"
    },

    {
      parameter: "Total ON",

      baseline:
        baseline.totalOn,

      optimal:
        optimal.totalOn,

      selisih:
        baseline.totalOn -
        optimal.totalOn,

      persentase:
        (
          (
            baseline.totalOn -
            optimal.totalOn
          ) /
          baseline.totalOn
        * 100
        ).toFixed(2) + " %"
    },

    {
      parameter: "Undershoot",

      baseline:
        baseline.undershoot,

      optimal:
        optimal.undershoot,

      selisih:
        (
          baseline.undershoot -
          optimal.undershoot
        ).toFixed(2),

      persentase:
        (
          (
            baseline.undershoot -
            optimal.undershoot
          ) /
          baseline.undershoot
        * 100
        ).toFixed(2) + " %"
    }
];

console.table(comparison);

    exportToExcel(
    result.results,
    ranking,
    comparison
    );

    console.log(
    "\nFile Excel berhasil dibuat!"
    );

}

main();