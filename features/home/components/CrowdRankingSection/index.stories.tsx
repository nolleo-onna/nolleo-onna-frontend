import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { CONGESTION_QUERY_KEY } from "@/features/home/hooks/useCongestion";
import CrowdRankingSection from "./index";

// 2026-12-27 운영 API 응답에서 추린 값
const CONGESTION = [
  {
    districtName: "해운대구",
    rate: 82.84263157894736,
    baseYmd: "20261227",
    attractions: [
      {
        attractionName: "부산시립미술관",
        rate: 100.0
      },
      {
        attractionName: "부산 해운대시장",
        rate: 98.34
      },
      {
        attractionName: "해운대수목원",
        rate: 27.58
      }
    ]
  },
  {
    districtName: "수영구",
    rate: 62.893750000000004,
    baseYmd: "20261227",
    attractions: [
      {
        attractionName: "광안리해수욕장",
        rate: 90.59
      },
      {
        attractionName: "민락수변공원",
        rate: 84.93
      },
      {
        attractionName: "영주암(부산)",
        rate: 32.79
      }
    ]
  },
  {
    districtName: "부산진구",
    rate: 58.836666666666666,
    baseYmd: "20261227",
    attractions: [
      {
        attractionName: "KT&G 상상마당 부산",
        rate: 90.89
      },
      {
        attractionName: "전포카페거리",
        rate: 86.51
      },
      {
        attractionName: "한국신발관",
        rate: 22.86
      }
    ]
  },
  {
    districtName: "영도구",
    rate: 67.89888888888889,
    baseYmd: "20261227",
    attractions: [
      {
        attractionName: "영도 흰여울해안터널",
        rate: 89.68
      },
      {
        attractionName: "태종대 (부산 국가지질공원)",
        rate: 88.43
      },
      {
        attractionName: "영도 조내기 고구마 역사기념관",
        rate: 14.5
      }
    ]
  }
];

// useCongestion(react-query)가 QueryClientProvider를 필요로 해서 스토리 전용으로 감싸줌.
// 스토리에선 API가 없어 캐시를 미리 채워 그린다.
const meta = {
  title: "Home/CrowdRankingSection",
  component: CrowdRankingSection,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", nextjs: { appDirectory: true } },
  decorators: [
    (Story) => {
      const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
      });
      queryClient.setQueryData(CONGESTION_QUERY_KEY, CONGESTION);
      return (
        <QueryClientProvider client={queryClient}>
          <div className="bg-gray-50 px-8">
            <Story />
          </div>
        </QueryClientProvider>
      );
    },
  ],
} satisfies Meta<typeof CrowdRankingSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
