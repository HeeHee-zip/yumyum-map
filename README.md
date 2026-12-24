# 🍽️ 희희의 냠냠맵

병점·동탄 중심으로 직접 맛본 곳을 모아 둔 희희의 냠냠맵이에요.
지도·리스트·룰렛으로 오늘의 한 끼를 골라 보세요 ◡̈

## 🌐 바로가기

- **라이브 지도**: https://heehee-zip.github.io/yumyum-map/
- **GitHub 저장소**: https://github.com/HeeHee-zip/yumyum-map
- **인스타그램**: [@oneul.hanip.zip](https://www.instagram.com/oneul.hanip.zip/)
- **네이버 블로그**: [Daheehee's TMI BOX](https://blog.naver.com/dahee_hee)

## ✨ 이런 걸 할 수 있어요

- **지도 탭** — 맛집 핀을 누르면 사진·한 줄 소개·사심별점(직접 매긴 별점)을 팝업 카드로 보여 줘요.
- **리스트 탭** — 동네(병점 / 동탄 / 수원·오산 / 서울)와 종류별로 골라 볼 수 있어요.
- **오늘 뭐 먹지?** — 조건을 고르고 룰렛을 돌리면 오늘의 맛집을 골라 줘요.
- **💌 맛집 추천하기** — 가볼 만한 곳을 구글폼으로 추천받아요.

지금까지 모은 맛집은 **39곳**이에요. (병점 11 · 동탄 22 · 수원·오산 5 · 서울 1)

## ➕ 맛집 추가하기

`places.js` 파일 하나만 고치면 돼요. (화면 `index.html`은 손댈 필요 없어요)

1. `places.js`의 `window.PLACES = [` 목록 맨 끝에 맛집 블록을 붙여 넣어요. (앞 항목 `}` 뒤에 쉼표 꼭!)
2. 사진은 `images/` 폴더에 넣고 `thumb: "images/파일이름.jpg"`로 적어요.
3. 저장 → 새로고침하면 끝! 자세한 항목 설명과 좌표 찾는 법은 [HOW_TO_ADD.md](HOW_TO_ADD.md)에서 볼 수 있어요.

## 📁 폴더 구성

```
oneul-hanip-map/
├─ index.html      ← 화면(디자인·지도·리스트·룰렛)
├─ places.js       ← 맛집 목록 데이터 (여기만 수정!)
├─ images/         ← 맛집 썸네일 사진 39장
├─ HOW_TO_ADD.md   ← 맛집 추가·배포 초간단 가이드
└─ README.md       ← 지금 보고 있는 이 문서
```

## 🛠️ 만든 방식

- 정적 웹사이트(HTML/CSS/JavaScript) — 서버나 빌드 과정 없이 GitHub Pages로 무료 공개
- 지도: [Leaflet](https://leafletjs.com/) + © [OpenStreetMap](https://www.openstreetmap.org/copyright) 기여자들
- 폰트: Google Fonts의 [Gowun Batang](https://fonts.google.com/specimen/Gowun+Batang)
