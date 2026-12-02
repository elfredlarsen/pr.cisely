import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  deletesLastActiveCategory,
  keepsAnActiveCategory,
} from "@/lib/categories.functions";

const rows = [
  { id: "1", value: "skranke", hidden: false },
  { id: "2", value: "telefon", hidden: true },
];

describe("kategoriregler", () => {
  it("afviser sletning af den eneste aktive kategori", () => {
    assert.equal(deletesLastActiveCategory(rows, "1"), true);
  });

  it("tillader sletning af en skjult kategori eller når en anden er aktiv", () => {
    assert.equal(deletesLastActiveCategory(rows, "2"), false);
    assert.equal(
      deletesLastActiveCategory(
        rows.map((row) => ({ ...row, hidden: false })),
        "1",
      ),
      false,
    );
  });

  it("afviser en tom eller ukendt liste over aktive kategorier", () => {
    assert.equal(keepsAnActiveCategory(rows, []), false);
    assert.equal(keepsAnActiveCategory(rows, ["ukendt"]), false);
  });

  it("tillader en liste med mindst én af brugerens kategorier", () => {
    assert.equal(keepsAnActiveCategory(rows, ["skranke"]), true);
  });
});
