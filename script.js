'use strict';

// ऋण विवरण
const PRINCIPAL = 20000;
const MONTHLY_RATE = 0.03;
const START_DATE = new Date(2026, 11, 2); // 2 दिसंबर 2026
const LENDER = 'राजू पुरैनी';
const BORROWER = 'सुलेखा देवी';

// रुपये का प्रारूप
const money = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0
}).format(amount);

// हिंदी तारीख
const dateHindi = (date) => new Intl.DateTimeFormat('hi-IN', {
  day: '2-digit',
  month: 'long',
  year: 'numeric'
}).format(date);

// बीते समय की गणना
function getElapsedTime(start, end) {
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days)
  };
}

// ब्याज और लेजर अपडेट
function updateLedger() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const start = new Date(START_DATE);
  start.setHours(0, 0, 0, 0);

  const elapsedDays = Math.max(
    0,
    Math.floor((today.getTime() - start.getTime()) / 86400000)
  );

  // साधारण ब्याज: मूलधन × मासिक दर × (दिन / 30)
  const interest = PRINCIPAL * MONTHLY_RATE * (elapsedDays / 30);
  const total = PRINCIPAL + interest;

  const elapsed = getElapsedTime(start, today);
  const elapsedText =
    `${elapsed.years} साल ${elapsed.months} माह ${elapsed.days} दिन`;

  // कुल रकम दिखाएँ
  document.getElementById('principal').textContent = money(PRINCIPAL);
  document.getElementById('interest').textContent = money(interest);
  document.getElementById('total').textContent = money(total);

  // लेजर की पंक्ति बनाएँ
  const row = document.createElement('tr');

  const cells = [
    {
      label: 'तारीख',
      value: dateHindi(start)
    },
    {
      label: 'लेन-देन का विवरण',
      value: `${LENDER} ने ${BORROWER} को ${money(PRINCIPAL)} दिए।`,
      className: 'transaction'
    },
    {
      label: 'ब्याज दर',
      value: '3% प्रति महीना'
    },
    {
      label: 'बीता समय',
      value: elapsedText,
      className: 'time'
    },
    {
      label: 'मूलधन',
      value: money(PRINCIPAL),
      className: 'money principal'
    },
    {
      label: 'ब्याज',
      value: money(interest),
      className: 'money interest'
    }
  ];

  cells.forEach((cell) => {
    const td = document.createElement('td');

    td.dataset.label = cell.label;
    td.textContent = cell.value;

    if (cell.className) {
      td.className = cell.className;
    }

    row.appendChild(td);
  });

  // पुरानी पंक्ति हटाकर नई पंक्ति दिखाएँ
  const ledgerBody = document.getElementById('ledger-body');
  ledgerBody.replaceChildren(row);

  // ब्याज का पूरा हिसाब
  const calculation = document.getElementById('calculation');

  calculation.textContent =
    `${elapsedDays} दिन ÷ 30 × 3% × ${money(PRINCIPAL)} = ` +
    `${money(interest)} ब्याज। कुल देय रकम = ${money(total)}।`;

  // आखिरी अपडेट की तारीख
  document.getElementById('updated-at').textContent =
    `आखिरी अपडेट: ${dateHindi(today)}`;
}

// पेज खुलते ही हिसाब अपडेट करें
updateLedger();

// हर मिनट हिसाब अपडेट होगा
window.setInterval(updateLedger, 60 * 1000);