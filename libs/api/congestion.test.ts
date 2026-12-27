import { afterEach, describe, expect, it, vi } from "vitest";

import { clientFetch } from "@/libs/clientFetch";
import { fetchCongestion } from "./congestion";

vi.mock("@/libs/clientFetch", () => ({ clientFetch: vi.fn() }));

const respond = (data: unknown) =>
  vi.mocked(clientFetch).mockResolvedValue({ ok: true, json: async () => ({ status: 200, data }) } as Response);

const EMPTY = { district: "수영구", rate: 0, baseYmd: "-", attractions: [] };
const FILLED = { district: "해운대구", rate: 82.8, baseYmd: "20261227", attractions: [{ name: "해운대해수욕장", rate: 82.8 }] };

afterEach(() => vi.clearAllMocks());

describe("fetchCongestion", () => {
  it("값이 없는 구(관광지 목록이 빈 구)는 0%로 넘기지 않고 뺀다", async () => {
    respond([EMPTY, FILLED]);
    expect(await fetchCongestion()).toEqual([FILLED]);
  });

  it("서버 캐시가 통째로 비면 빈 목록", async () => {
    respond([EMPTY]);
    expect(await fetchCongestion()).toEqual([]);
  });
});
