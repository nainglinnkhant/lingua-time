import { strict as assert } from "node:assert"
import { test } from "node:test"

import {
  generateDate,
  generateDateString,
} from "../components/lingua-time/datetime-utils"

void test("incomplete dates do not produce invalid suggestions", () => {
  assert.equal(generateDate("12/0"), null)
  assert.equal(generateDate("not a date"), null)
})

void test("suggestions recover when the date is completed", () => {
  const date = generateDate("12/01")
  assert.ok(date)
  assert.ok(generateDateString(date))
})
