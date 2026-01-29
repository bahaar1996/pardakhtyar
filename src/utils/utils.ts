export const separateRial = (number: string) => {
  const numStr = number.replace(/[^0-9]/g, "");
  return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export function rialToTomanWords(rialString: string) {
  // comma deleted
  const rial = Number(rialString.replace(/,/g, ""));
  const toman = Math.floor(rial / 10); //convert rial to toman

  return numberToWords(toman) + " تومان";
}

// convert number to persian letters
function numberToWords(num: number) {
  if (num === 0) return "صفر";

  const scales = ["", "هزار", "میلیون", "میلیارد"];

  const parts = [];

  let scaleIndex = 0;
  let number = num;

  while (number > 0) {
    const chunk = number % 1000;

    if (chunk !== 0) {
      const chunkWords = convertThreeDigits(chunk);
      const scaleWord = scales[scaleIndex];
      parts.unshift(chunkWords + (scaleWord ? " " + scaleWord : ""));
    }

    number = Math.floor(number / 1000);
    scaleIndex++;
  }

  return parts.join(" و ");
}

function convertThreeDigits(num: number) {
  const ones = [
    "",
    "یک",
    "دو",
    "سه",
    "چهار",
    "پنج",
    "شش",
    "هفت",
    "هشت",
    "نه",
    "ده",
    "یازده",
    "دوازده",
    "سیزده",
    "چهارده",
    "پانزده",
    "شانزده",
    "هفده",
    "هجده",
    "نوزده",
  ];

  const tens = [
    "",
    "",
    "بیست",
    "سی",
    "چهل",
    "پنجاه",
    "شصت",
    "هفتاد",
    "هشتاد",
    "نود",
  ];

  const hundreds = [
    "",
    "صد",
    "دویست",
    "سیصد",
    "چهارصد",
    "پانصد",
    "ششصد",
    "هفتصد",
    "هشتصد",
    "نهصد",
  ];

  let result = [];

  const h = Math.floor(num / 100);
  const t = num % 100;

  if (h > 0) result.push(hundreds[h]);

  if (t > 0) {
    if (t < 20) {
      result.push(ones[t]);
    } else {
      const ten = Math.floor(t / 10);
      const one = t % 10;

      result.push(tens[ten] + (one > 0 ? " و " + ones[one] : ""));
    }
  }

  return result.join(" و ");
}
