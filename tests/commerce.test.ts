import test from "node:test";
import assert from "node:assert/strict";
import { formatMoney } from "../src/lib/utils";

test("formatMoney formats DZD", () => {
  assert.equal(formatMoney(6900, "DZD"), "69 DA");
});
