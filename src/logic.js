const days = [
  "E hënë",
  "E martë",
  "E mërkurë",
  "E enjte",
  "E premte",
  "E shtunë",
  "E diel"
];

const sections = {
  orari: {
    title: "Orari",
    icon: "▦",
    color: "#215C54",
    bg: "#D8F4EB",
    hint: "Orët sipas ditëve të javës"
  },

  detyrat: {
    title: "Detyrat",
    icon: "✓",
    color: "#5A46AB",
    bg: "#EAE5FF",
    hint: "Çfarë duhet të dorëzosh?"
  },

  provimet: {
    title: "Provimet",
    icon: "◎",
    color: "#994527",
    bg: "#FFE5D6",
    hint: "Datat dhe temat e provimeve"
  },

  notat: {
    title: "Notat",
    icon: "★",
    color: "#80570F",
    bg: "#FFF0BF",
    hint: "Çdo notë ka peshë të barabartë"
  }
};

const pad = n => String(n).padStart(2, "0");

function dateText(d) {
  return [
    pad(d.getDate()),
    pad(d.getMonth() + 1),
    d.getFullYear()
  ].join(".");
}

function validTime(time) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
}

function parseDate(date, time) {
  if (!/^\d{2}\.\d{2}\.\d{4}$/.test(date)
    || !validTime(time)) {
    return null;
  }

  const [day, month, year] = date.split(".").map(Number);
  const [h, m] = time.split(":").map(Number);

  const d = new Date(year, month - 1, day, h, m);

  return dateText(d) === date &&
    d.getHours() === h &&
    d.getMinutes() === m
    ? d.getTime()
    : null;
}

function average(items) {
  const grades = items.filter(
    x => x.kind === "notat"
  );

  if (!grades.length) return "—";

  return (
    grades.reduce(
      (sum, x) => sum + Number(x.grade), 0
    ) / grades.length
  ).toFixed(2);
}

function validate(item) {
  if (!item.subject.trim())
    return "Shkruaj emrin e lëndës.";

  if (item.kind === "notat")
    return /^[1-5]$/.test(item.grade)
      ? null
      : "Shkruaj një notë nga 1 deri në 5.";

  if (!validTime(item.time))
    return "Shkruaj orën në formatin 08:30.";

  if (item.kind === "orari")
    return null;

  if (!item.note.trim())
    return "Shkruaj detyrën ose temën e provimit.";

  if (parseDate(item.date, item.time) === null)
    return "Kontrollo datën. Përdor DD.MM.VVVV.";

  return null;
}

function ordered(items, kind) {
  const list = items.filter(
    x => x.kind === kind
  );

  if (kind === "orari") {
    return list.sort(
      (a, b) =>
        a.day - b.day ||
        a.time.localeCompare(b.time)
    );
  }

  if (kind === "notat")
    return list;

  return list.sort(
    (a, b) =>
      Number(a.done) - Number(b.done) ||
      a.due - b.due
  );
}

module.exports = {
  sections,
  days,
  dateText,
  parseDate,
  average,
  validate,
  ordered
};