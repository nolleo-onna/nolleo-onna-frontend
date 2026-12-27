import { describe, expect, it } from "vitest";

import { extractDistrictName } from "@/features/hankkut/utils/regionEvents";

import { CURATED_EVENTS } from "./curatedEvents";

describe("CURATED_EVENTS", () => {
  it("contentId가 겹치지 않는다", () => {
    expect(new Set(CURATED_EVENTS.map((e) => e.contentId)).size).toBe(CURATED_EVENTS.length);
  });

  it.each(CURATED_EVENTS)("$title — 기간이 2027년 1~3월에 걸치고 주소에서 구를 뽑을 수 있다", (event) => {
    expect(event.eventStartDate <= event.eventEndDate).toBe(true);
    expect(event.eventStartDate <= "2027-03-31" && event.eventEndDate >= "2027-01-01").toBe(true);
    expect(extractDistrictName(event.addr1)).not.toBeNull();
  });
});
