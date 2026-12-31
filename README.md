# Marco You · 유건호

**ESG & Quantitative Research Analyst** · Seoul, South Korea · [LinkedIn](https://www.linkedin.com/in/gyou)

[한국어](#한국어) · [English](#english)

## 한국어

AI로 공시와 무역 데이터를 읽어 기업 실적으로 연결하고, 그 결과를 펀더멘털 분석과 시스테마틱 전략에 씁니다. 공시를 AI에 잇는 Open Proxy MCP 개발을 이끌었고, 수출 모멘텀과 퀄리티 팩터를 설계했습니다.

[포트폴리오](https://marcoyou.github.io/) · [About & CV](https://marcoyou.github.io/about/) · [국문 이력서 PDF](https://marcoyou.github.io/assets/marco-you-ko.pdf)

| 프로젝트 | 주요 사례 |
| --- | --- |
| [Open Proxy MCP](https://marcoyou.github.io/projects/open-proxy/) | AI가 한국과 미국의 기업 공시를 원문에서 찾아 답하게 합니다. [엔비디아 분기 실적을 물었을 때 열리는 답](https://marcoyou.github.io/projects/open-proxy/#analysis) |
| [World Export Data](https://marcoyou.github.io/projects/world-export/) | AI로 무역 데이터를 기업 실적으로 바꾸고, 코스피 116종목으로 수출 모멘텀 전략을 검증했습니다. [보유 기간별 수익률과 최대 낙폭 비교](https://marcoyou.github.io/projects/world-export/#study) |
| [Industry Dive](https://marcoyou.github.io/projects/industry-dive/) | 전기차부터 스마트폰까지 여섯 제품을 부품 단위로 분해하고, 부품에 적힌 이름을 기업 공시와 대조했습니다. [둥관 NVT에서 모회사 TDK까지 추적한 과정](https://marcoyou.github.io/projects/industry-dive/#evidence) |
| [Industry in a Minute](https://marcoyou.github.io/projects/industry-in-a-minute/) | 반도체가 만들어지는 순서로 18초짜리 영상 다섯 편을 골라 볼 수 있습니다. [HBM 적층 영상 보기](https://marcoyou.github.io/projects/industry-in-a-minute/?clip=hbm) |
| [Market Calendar Widgets](https://marcoyou.github.io/projects/market-calendar/) | 시장 일정을 지하철 노선도로 그려 휴대폰 홈 화면에 담았습니다. [자정이 지나도 발표 결과를 확인하는 방법](https://marcoyou.github.io/projects/market-calendar/#overnight) |
| [Design Systems](https://marcoyou.github.io/projects/design-systems/) | 화면을 말로 요청하면 AI가 같은 부품과 규칙으로 그리는 금융 화면 디자인 시스템 여섯입니다. [부품을 직접 눌러 보는 모음집](https://claude.ai/artifact/WGgF59i5WZ2tnuqsTUYsYt) |

## English

I read filings and trade data with AI, link them to company earnings, and use the results in fundamental analysis and systematic strategies. I led the development of Open Proxy MCP, which connects company filings to AI, and designed export momentum and quality factors.

[Portfolio](https://marcoyou.github.io/en/) · [About & CV](https://marcoyou.github.io/en/about/) · [English CV PDF](https://marcoyou.github.io/assets/marco-you-en.pdf)

| Project | Selected work |
| --- | --- |
| [Open Proxy MCP](https://marcoyou.github.io/en/projects/open-proxy/) | Open Proxy lets AI find its answers in the original company filings of Korea and the US. [See the answer to a question about NVIDIA’s quarters.](https://marcoyou.github.io/en/projects/open-proxy/#analysis) |
| [World Export Data](https://marcoyou.github.io/en/projects/world-export/) | I used AI to turn trade data into company earnings, then backtested export momentum across 116 KOSPI stocks. [Compare returns and maximum drawdowns by holding period.](https://marcoyou.github.io/en/projects/world-export/#study) |
| [Industry Dive](https://marcoyou.github.io/en/projects/industry-dive/) | Six products, from an electric car to a phone, taken apart into their parts, with the names on the parts checked against company filings. [Follow the trail from Dongguan NVT to its parent, TDK.](https://marcoyou.github.io/en/projects/industry-dive/#evidence) |
| [Industry in a Minute](https://marcoyou.github.io/en/projects/industry-in-a-minute/) | Five 18-second films follow the order in which a chip is made, up to the robot that it drives. [Watch how HBM is stacked.](https://marcoyou.github.io/en/projects/industry-in-a-minute/?clip=hbm) |
| [Market Calendar Widgets](https://marcoyou.github.io/en/projects/market-calendar/) | A phone widget that draws the market calendar as a subway map. [See how a late release stays visible the next morning.](https://marcoyou.github.io/en/projects/market-calendar/#overnight) |
| [Design Systems](https://marcoyou.github.io/en/projects/design-systems/) | Six design systems for finance: ask for a screen in plain words, and AI draws it with the same parts and rules. [Try the parts in the collection.](https://claude.ai/artifact/WGgF59i5WZ2tnuqsTUYsYt) |

## 저장소 · Repository

GitHub Pages는 `main` 브랜치에서 한국어 페이지(`/`), 영어 페이지(`/en/`), 공용 파일(`/assets/`)을 제공합니다. 이 저장소에는 공개 페이지와 이력서, 포트폴리오에 쓰인 이미지와 영상을 담았습니다. 원본 데이터와 연구 코드, 영상 제작 도구는 별도로 관리합니다.

첫 화면과 About, 프로젝트 번호와 앞뒤 이동은 `content/site.json` 한 파일에서 나옵니다. 프로젝트를 더하거나 순서를 바꾸는 방법은 다음과 같습니다.

1. `content/site.json`의 목록을 고치고, 그림을 `assets/gallery/`에 넣습니다. 첫 화면은 여섯 칸이고, 일곱 번째 프로젝트부터는 좌우로 넘기는 화살표가 생깁니다.
2. 프로젝트 페이지의 글과 그림은 `content/pages/`에 한국어와 영어를 나란히 적습니다. 숫자는 `content/lib/charts.mjs`가 차트로 바꿉니다. 링크를 보낼 때 뜨는 그림은 `node tools/share.mjs`로 그립니다.
3. `node tools/build.mjs`로 한국어와 영어 페이지를 함께 씁니다. 글꼴에 없는 한글이 있다고 알리면 `python3 tools/font.py`에 SUIT 원본을 넣어 글꼴 조각을 다시 만듭니다.
4. `node tools/test.mjs`로 화면 크기별 배치, 링크, 색 대비, 자판 이동을 확인합니다.

GitHub Pages serves Korean pages at `/`, English pages at `/en/` and shared files at `/assets/` from the `main` branch. This repository contains the published pages, CVs and selected media. I keep the underlying datasets, research code and film tools separate.

The first page, About, and the project numbers come from one file, `content/site.json`. To add or reorder projects:

1. Edit the list in `content/site.json` and put the picture in `assets/gallery/`. The first page holds six projects; from the seventh on, arrows lead to the next six.
2. Write the text and pictures of the project page in `content/pages/`, Korean and English side by side. `content/lib/charts.mjs` turns numbers into charts. `node tools/share.mjs` draws the picture that appears when a link is shared.
3. Run `node tools/build.mjs` to write the Korean and English pages. If it reports missing Hangul letters, run `python3 tools/font.py` with the original SUIT file.
4. Run `node tools/test.mjs` to check the layout at each window size, links, colour contrast and keyboard use.
