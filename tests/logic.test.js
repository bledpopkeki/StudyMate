const test = require("node:test");

const assert = require("node:assert/strict");

const {
  average,
  parseDate,
  validate,
  ordered,
  dateText
} = require("../src/logic");

// Testi 1 - Mesatarja e notave

test("Llogaritja e mesatares", () => {

  const grades = [
    { kind: "notat", grade: "5" },
    { kind: "notat", grade: "4" }
  ];

  assert.equal(average(grades), "4.50");
  assert.equal(average([]), "—");

});

// Testi 2 - Kontrollimi i datave

test("Kontrollimi i datave", () => {

  assert.equal(
    parseDate("31.02.2027", "10:00"),
    null
  );

  assert.equal(
    parseDate("01.01.2027", "25:00"),
    null
  );

  assert.equal(
    dateText(
      new Date(
        parseDate("29.02.2028", "08:30")
      )
    ),
    "29.02.2028"
  );

});

// Testi 3 - Kontrollimi i notave

test("Kontrollimi i notave", () => {

  const item = {
    kind: "notat",
    subject: "Matematikë"
  };

  assert.equal(
    validate({ ...item, grade: "5" }),
    null
  );

  assert.ok(
    validate({ ...item, grade: "6" })
  );

  assert.ok(
    validate({ ...item, grade: "0" })
  );

});

// Testi 4 - Renditja e orarit

test("Renditja e orarit", () => {

  const data = [
    {
      kind: "orari",
      day: 1,
      time: "09:00"
    },
    {
      kind: "orari",
      day: 0,
      time: "08:00"
    }
  ];

  const result = ordered(data, "orari");

  assert.equal(result[0].day, 0);

});

// Testi 5 - Renditja e detyrave

test("Renditja e detyrave", () => {

  const data = [
    {
      kind: "detyrat",
      due: 1,
      done: true
    },
    {
      kind: "detyrat",
      due: 2,
      done: false
    }
  ];

  const result = ordered(data, "detyrat");

  assert.equal(result[0].done, false);

});