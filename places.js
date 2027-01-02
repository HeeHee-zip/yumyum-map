/*
 * ┌──────────────────────────────────────────────────────────────┐
 * │ 히히의 냠냠맵 · 병점·동탄 맛집 지도 — 맛집 목록 데이터 (places.js) │
 * └──────────────────────────────────────────────────────────────┘
 *
 *  이 파일 하나만 고치면 맛집이 추가·수정돼요! (index.html은 건드릴 필요 없음)
 *
 *  ▶ 새 맛집 추가하는 법 (3분이면 끝!)
 *  1) 맨 아래 `window.PLACES = [` 목록에서 마지막 항목 끝 `}` 뒤에 쉼표(,)를 찍어요.
 *  2) 그 아래에 아래 "복사용 블록"을 그대로 붙여 넣고 내용만 바꿔요.
 *  3) 사진은 images/ 폴더에 넣고, thumb에는 "images/내사진.jpg"처럼 파일 이름을 적어요.
 *     (사진이 없으면 thumb: "" 로 비워 둬도 기본 이미지로 예쁘게 보여요!)
 *  4) 저장한 뒤 index.html을 새로고침하면 끝! 배포 사이트도 다시 올리면 반영돼요.
 *
 *  ▶ 각 항목 설명
 *    id          : 겹치지 않는 짧은 영문/숫자 (예: "p40", "next-01")
 *    name        : 가게 이름
 *    area        : 동네 — "병점" / "동탄" / "수원·오산" / "서울" 중 하나 (새 동네를 쓰면 필터도 자동으로 생겨요)
 *    category    : 종류 — "한식" / "고기·구이" / "일식·초밥" / "라멘·면" / "족발·보쌈" /
 *                  "양식·퓨전" / "중식·아시안" / "카페·디저트" / "술집·포차" 중 하나
 *    oneLiner    : 한 줄 소개 (짧고 맛있게!)
 *    blogUrl     : 내 블로그 후기 주소. 아직 후기 글이 없으면 "" (빈칸)으로 둬요.
 *    naverMapUrl : 네이버지도에서 가게를 검색한 뒤 주소창의 링크를 복사해 붙여 넣어요.
 *    lat / lng   : 위도·경도. 네이버지도에서 가게를 우클릭 → "현재 위치 복사" 등으로 확인한
 *                  숫자를 넣으면 돼요. (예: 37.2041, 127.0311)
 *    thumb       : 대표 사진 경로 (예: "images/40_가게이름.jpg")
 *    status      : "visited" = 맛본 곳 / "planned" = 맛볼 곳(가볼 곳)
 *    myRating    : 작성자가 직접 매긴 별점 (0.5 단위, 1~5 / 반개는 3.5처럼 적어요)
 *                  → 아직 안 매긴 곳은 null. 지도 탭 핀 팝업 카드에만 작게 보여요.
 *    naverRating : 네이버 플레이스 별점 (실제로 확인한 숫자만! 모르면 null — 추측값 금지)
 *                  → 값이 있을 때만 팝업 카드에 "네이버 4.x"로 작게 보여요.
 */

/* ────────────────────────────────────────────────────────────────
 *  💌 가볼 만한 곳 추천 받기 (구글폼 연결)
 *  - 구글폼 주소를 아래 따옴표 안에 한 줄 붙여 넣으면, 화면의 💌 추천하기 버튼이
 *    새 탭에서 그 구글폼을 열어요.
 *  - 비워 두면 "곧 구글폼이 연결돼요!" 안내 창(인스타 DM 안내)이 떠요.
 *  - 지금은 추천용 구글폼(공개 응답 링크)이 연결돼 있어요!
 * ──────────────────────────────────────────────────────────────── */
window.RECOMMEND_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScY0MQXKzwXX-hojY9SACHu9vGXPzYRmjgQi0ZpMmLaqWwZcw/viewform";

/* ────────────────────────────────────────────────────────────────
 *  📋 복사용 블록 — "맛볼 곳" 맛집을 넣을 때 아래 주석을 풀고 내용만 바꿔 쓰세요.
 *  (아래는 예시일 뿐, 실제 가게가 아니에요. 주석 상태라 지금은 화면에 안 나와요!)
 *
 *  {
 *    id: "next-01",
 *    name: "가게 이름을 적어 주세요",
 *    area: "병점",                       // 병점 / 동탄 / 수원·오산 / 서울
 *    category: "한식",                   // 위 종류 중 하나
 *    oneLiner: "여기 가보고 싶은 이유 한 줄!",
 *    blogUrl: "",                        // 아직 후기가 없으면 빈칸
 *    naverMapUrl: "https://map.naver.com/p/search/가게%20이름",
 *    lat: 37.2041,
 *    lng: 127.0311,
 *    thumb: "",                          // 사진을 넣으면 "images/next-01.jpg"
 *    status: "planned",                  // 맛볼 곳은 "planned"!
 *    myRating: null,                     // 아직 안 먹어 봤으면 null (먹어 보고 0.5 단위로)
 *    naverRating: null                   // 실제 확인한 네이버 별점만, 모르면 null
 *  },
 * ──────────────────────────────────────────────────────────────── */

window.PLACES = [
  {
    id: "p01",
    name: "백년고등어1750 신동탄점",
    area: "병점",
    category: "한식",
    oneLiner: "주차 넓고 깔끔한 화덕 생선구이 정식 — 부모님 모시기 좋은 곳",
    blogUrl: "https://blog.naver.com/dahee_hee/224517782187",
    naverMapUrl: "https://map.naver.com/p/search/%EB%B0%B1%EB%85%84%EA%B3%A0%EB%93%B1%EC%96%B41750%20%EC%8B%A0%EB%8F%99%ED%83%84%EC%A0%90",
    lat: 37.228598,
    lng: 127.070764,
    thumb: "images/01_baeknyeon.jpg",
    status: "visited",
    myRating: 3.5,
    naverRating: null
  },
  {
    id: "p02",
    name: "족발신선생 화성병점점",
    area: "병점",
    category: "족발·보쌈",
    oneLiner: "화덕에 구워 끝까지 따뜻한 병점 족발 맛집",
    blogUrl: "https://blog.naver.com/dahee_hee/224513118784",
    naverMapUrl: "https://map.naver.com/p/search/%EC%A1%B1%EB%B0%9C%EC%8B%A0%EC%84%A0%EC%83%9D%20%ED%99%94%EC%84%B1%EB%B3%91%EC%A0%90%EC%A0%90",
    lat: 37.206254,
    lng: 127.036082,
    thumb: "images/02_jokbal-sinseonsaeng.jpg",
    status: "visited",
    myRating: 4.0,
    naverRating: null
  },
  {
    id: "p03",
    name: "역북집 병점역점",
    area: "병점",
    category: "고기·구이",
    oneLiner: "사장님 친절하고 고소한 병점역 삼겹살 맛집",
    blogUrl: "https://blog.naver.com/dahee_hee/224509437291",
    naverMapUrl: "https://map.naver.com/p/search/%EC%97%AD%EB%B6%81%EC%A7%91%20%EB%B3%91%EC%A0%90%EC%97%AD%EC%A0%90",
    lat: 37.203381,
    lng: 127.029046,
    thumb: "images/03_yeokbukjip.jpg",
    status: "visited",
    myRating: 4.0,
    naverRating: null
  },
  {
    id: "p04",
    name: "다로갈비 병점점",
    area: "병점",
    category: "고기·구이",
    oneLiner: "황제갈비살·수제돼지양념구이 가성비 숯불갈비",
    blogUrl: "https://blog.naver.com/dahee_hee/224506279522",
    naverMapUrl: "https://map.naver.com/p/search/%EB%8B%A4%EB%A1%9C%EA%B0%88%EB%B9%84%20%EB%B3%91%EC%A0%90%EC%A0%90",
    lat: 37.21218,
    lng: 127.038878,
    thumb: "images/04_darogalbi.jpg",
    status: "visited",
    myRating: 5.0,
    naverRating: null
  },
  {
    id: "p05",
    name: "쭈꾸미여왕 병점직영점",
    area: "병점",
    category: "한식",
    oneLiner: "병점 중심상가 쭈삼(쭈꾸미+삼겹) 맛집",
    blogUrl: "https://blog.naver.com/dahee_hee/224237478313",
    naverMapUrl: "https://map.naver.com/p/search/%EC%AD%88%EA%BE%B8%EB%AF%B8%EC%97%AC%EC%99%95%20%EB%B3%91%EC%A0%90%EC%A7%81%EC%98%81%EC%A0%90",
    lat: 37.213929,
    lng: 127.040421,
    thumb: "images/05_jjugumiyewang.jpg",
    status: "visited",
    myRating: 3.5,
    naverRating: null
  },
  {
    id: "p06",
    name: "이우철한방누룽지삼계탕 동탄점",
    area: "동탄",
    category: "한식",
    oneLiner: "살이 홀라당 발라지는 한방 누룽지 삼계탕, 부모님 모시기 딱",
    blogUrl: "https://blog.naver.com/dahee_hee/224264002576",
    naverMapUrl: "https://map.naver.com/p/search/%EC%9D%B4%EC%9A%B0%EC%B2%A0%ED%95%9C%EB%B0%A9%EB%88%84%EB%A3%BD%EC%A7%80%EC%82%BC%EA%B3%84%ED%83%95%20%EB%8F%99%ED%83%84%EC%A0%90",
    lat: 37.193393,
    lng: 127.100022,
    thumb: "images/06_iucheol-samgyetang.jpg",
    status: "visited",
    myRating: 3.0,
    naverRating: null
  },
  {
    id: "p07",
    name: "경성역",
    area: "동탄",
    category: "고기·구이",
    oneLiner: "고기 구워주는 반송동 프라이빗 룸 고기집",
    blogUrl: "https://blog.naver.com/dahee_hee/224257863266",
    naverMapUrl: "https://map.naver.com/p/search/%EA%B2%BD%EC%84%B1%EC%97%AD%20%EB%8F%99%ED%83%84",
    lat: 37.207744,
    lng: 127.065449,
    thumb: "images/07_gyeongseongyeok.jpg",
    status: "visited",
    myRating: 3.5,
    naverRating: null
  },
  {
    id: "p08",
    name: "곧 동탄 본점",
    area: "동탄",
    category: "양식·퓨전",
    oneLiner: "VIP 라운지 '크레센트' 있는 프로포즈·기념일 프라이빗 룸 레스토랑",
    blogUrl: "https://blog.naver.com/dahee_hee/224256228260",
    naverMapUrl: "https://map.naver.com/p/search/%EA%B3%A7%20%EB%8F%99%ED%83%84%20%EB%B3%B8%EC%A0%90",
    lat: 37.181327,
    lng: 127.125289,
    thumb: "images/08_god-dongtan.jpg",
    status: "visited",
    myRating: 5.0,
    naverRating: null
  },
  {
    id: "p09",
    name: "반송돈 동탄북광장점",
    area: "동탄",
    category: "고기·구이",
    oneLiner: "동탄 북광장 백갈비·항아리 시리즈 고기 맛집",
    blogUrl: "https://blog.naver.com/dahee_hee/224240550538",
    naverMapUrl: "https://map.naver.com/p/search/%EB%B0%98%EC%86%A1%EB%8F%88%20%EB%8F%99%ED%83%84%EB%B6%81%EA%B4%91%EC%9E%A5%EC%A0%90",
    lat: 37.204986,
    lng: 127.074172,
    thumb: "images/09_bansongdon.jpg",
    status: "visited",
    myRating: 3.5,
    naverRating: null
  },
  {
    id: "p10",
    name: "스시츠카무 롯데백화점 동탄점",
    area: "동탄",
    category: "일식·초밥",
    oneLiner: "동탄역 롯데백화점 지하 회전초밥, 태블릿 주문초밥까지",
    blogUrl: "https://blog.naver.com/dahee_hee/224233718406",
    naverMapUrl: "https://map.naver.com/p/search/%EC%8A%A4%EC%8B%9C%EC%B8%A0%EC%B9%B4%EB%AC%B4%20%EB%A1%AF%EB%8D%B0%EB%B0%B1%ED%99%94%EC%A0%90%20%EB%8F%99%ED%83%84%EC%A0%90",
    lat: 37.200304,
    lng: 127.097932,
    thumb: "images/10_sushitsukamu.jpg",
    status: "visited",
    myRating: 4.0,
    naverRating: null
  },
  {
    id: "p11",
    name: "탐라육해 동탄북광장점",
    area: "동탄",
    category: "술집·포차",
    oneLiner: "쭈꾸미 샤브샤브·육회·회까지 즐기는 동탄 북광장 술집",
    blogUrl: "https://blog.naver.com/dahee_hee/224230828863",
    naverMapUrl: "https://map.naver.com/p/search/%ED%83%90%EB%9D%BC%EC%9C%A1%ED%95%B4%20%EB%8F%99%ED%83%84%EB%B6%81%EA%B4%91%EC%9E%A5%EC%A0%90",
    lat: 37.206789,
    lng: 127.073485,
    thumb: "images/11_tamla-yukhoe.jpg",
    status: "visited",
    myRating: 3.0,
    naverRating: null
  },
  {
    id: "p12",
    name: "초밥할뿐",
    area: "동탄",
    category: "일식·초밥",
    oneLiner: "회가 큰 석우동 가성비 초밥, 점심 9피스 12,000원",
    blogUrl: "https://blog.naver.com/dahee_hee/224222859195",
    naverMapUrl: "https://map.naver.com/p/search/%EC%B4%88%EB%B0%A5%ED%95%A0%EB%BF%90%20%EB%8F%99%ED%83%84",
    lat: 37.217368,
    lng: 127.07896,
    thumb: "images/12_chobap-halppun.jpg",
    status: "visited",
    myRating: 3.5,
    naverRating: null
  },
  {
    id: "p13",
    name: "유평리생선집 동탄본점",
    area: "동탄",
    category: "한식",
    oneLiner: "동탄 라크몽 지하, 어른 모시고 가기 좋은 생선구이 한식집",
    blogUrl: "https://blog.naver.com/dahee_hee/224188575625",
    naverMapUrl: "https://map.naver.com/p/search/%EC%9C%A0%ED%8F%89%EB%A6%AC%EC%83%9D%EC%84%A0%EC%A7%91%20%EB%8F%99%ED%83%84%EB%B3%B8%EC%A0%90",
    lat: 37.166904,
    lng: 127.105082,
    thumb: "images/13_yupyeongri.jpg",
    status: "visited",
    myRating: 4.0,
    naverRating: null
  },
  {
    id: "p14",
    name: "지안커피",
    area: "동탄",
    category: "카페·디저트",
    oneLiner: "2동탄 한옥 카페, 마당 화로 불멍·주차 가능",
    blogUrl: "https://blog.naver.com/dahee_hee/224186932344",
    naverMapUrl: "https://map.naver.com/p/search/%EC%A7%80%EC%95%88%EC%BB%A4%ED%94%BC%20%EB%8F%99%ED%83%84",
    lat: 37.158407,
    lng: 127.120049,
    thumb: "images/14_jian-coffee.jpg",
    status: "visited",
    myRating: 4.0,
    naverRating: null
  },
  {
    id: "p15",
    name: "진원소우 동탄목동점",
    area: "동탄",
    category: "고기·구이",
    oneLiner: "무한리필 소고기, 직원 친절로 재방문하게 되는 곳",
    blogUrl: "https://blog.naver.com/dahee_hee/224183165391",
    naverMapUrl: "https://map.naver.com/p/search/%EC%A7%84%EC%9B%90%EC%86%8C%EC%9A%B0%20%EB%8F%99%ED%83%84%EB%AA%A9%EB%8F%99%EC%A0%90",
    lat: 37.182952,
    lng: 127.123133,
    thumb: "images/15_jinwonsou.jpg",
    status: "visited",
    myRating: 4.5,
    naverRating: null
  },
  {
    id: "p16",
    name: "쿠로우사기 쿠로라멘",
    area: "병점",
    category: "라멘·면",
    oneLiner: "양 진짜 많은 닭육수 라멘 — 쿠로라멘·카라미소파이탄, 혼술세트도 OK",
    blogUrl: "https://blog.naver.com/dahee_hee/224528679942",
    naverMapUrl: "https://map.naver.com/p/search/%EC%BF%A0%EB%A1%9C%EC%9A%B0%EC%82%AC%EA%B8%B0%20%EB%B3%91%EC%A0%90%EC%A0%90",
    lat: 37.214629,
    lng: 127.041973,
    thumb: "images/16_kuroou-sagi.jpg",
    status: "visited",
    myRating: 4.0,
    naverRating: null
  },
  {
    id: "p17",
    name: "송도불고기 올림픽공원점",
    area: "서울",
    category: "고기·구이",
    oneLiner: "체조경기장(KSPO DOME) 콘서트 전 든든한 숯불 돼지불고기 밥집",
    blogUrl: "https://blog.naver.com/dahee_hee/224522275724",
    naverMapUrl: "https://map.naver.com/p/search/%EC%86%A1%EB%8F%84%EB%B6%88%EA%B3%A0%EA%B8%B0%20%EC%98%AC%EB%A6%BC%ED%94%BD%EA%B3%B5%EC%9B%90%EC%A0%90",
    lat: 37.516903,
    lng: 127.128895,
    thumb: "images/17_songdo-bulgogi.jpg",
    status: "visited",
    myRating: 3.5,
    naverRating: null
  },
  {
    id: "p18",
    name: "술속의밤 화성병점점",
    area: "병점",
    category: "술집·포차",
    oneLiner: "메인 안주 시키면 오뎅바 무료! 달 조명이 은은한 감성 술집",
    blogUrl: "https://blog.naver.com/dahee_hee/224519533081",
    naverMapUrl: "https://map.naver.com/p/search/%EC%88%A0%EC%86%8D%EC%9D%98%EB%B0%A4%20%ED%99%94%EC%84%B1%EB%B3%91%EC%A0%90%EC%A0%90",
    lat: 37.205933,
    lng: 127.030607,
    thumb: "images/18_sul-ui-bam.jpg",
    status: "visited",
    myRating: 3.0,
    naverRating: null
  },
  {
    id: "p19",
    name: "정담명가 남원추어탕",
    area: "수원·오산",
    category: "한식",
    oneLiner: "오산 몸보신 추어탕·추어정식·돈까스 세트, 주차 넉넉",
    blogUrl: "https://blog.naver.com/dahee_hee/224504475029",
    naverMapUrl: "https://map.naver.com/p/search/%EC%A0%95%EB%8B%B4%EB%AA%85%EA%B0%80%20%EB%82%A8%EC%9B%90%EC%B6%94%EC%96%B4%ED%83%95%20%EC%98%A4%EC%82%B0",
    lat: 37.19875,
    lng: 127.062329,
    thumb: "images/19_jeongdam-myeongga.jpg",
    status: "visited",
    myRating: 4.0,
    naverRating: null
  },
  {
    id: "p20",
    name: "냉삼이닭 동탄석우본점",
    area: "동탄",
    category: "고기·구이",
    oneLiner: "냉삼+무뼈국물닭발, 석우동 직장인 회식 맛집",
    blogUrl: "https://blog.naver.com/dahee_hee/224496955950",
    naverMapUrl: "https://map.naver.com/p/search/%EB%83%89%EC%82%BC%EC%9D%B4%EB%8B%AD%20%EB%8F%99%ED%83%84%EC%84%9D%EC%9A%B0%EB%B3%B8%EC%A0%90",
    lat: 37.218013,
    lng: 127.077834,
    thumb: "images/20_naengsam-idak.jpg",
    status: "visited",
    myRating: 3.5,
    naverRating: null
  },
  {
    id: "p21",
    name: "카페 엘토브",
    area: "수원·오산",
    category: "카페·디저트",
    oneLiner: "오산 4층 대형 베이커리 카페, 사워도우·소금빵",
    blogUrl: "https://blog.naver.com/dahee_hee/224487257183",
    naverMapUrl: "https://map.naver.com/p/search/%EC%B9%B4%ED%8E%98%20%EC%97%98%ED%86%A0%EB%B8%8C%20%EC%98%A4%EC%82%B0",
    lat: 37.187354,
    lng: 127.059408,
    thumb: "images/21_eltov.jpg",
    status: "visited",
    myRating: 3.5,
    naverRating: null
  },
  {
    id: "p22",
    name: "솥고집 병점역점",
    area: "병점",
    category: "고기·구이",
    oneLiner: "숙성 삼겹살·김치를 무쇠 솥뚜껑에 구워 먹는 병점역 솥뚜껑삼겹살",
    blogUrl: "https://blog.naver.com/dahee_hee/224486051031",
    naverMapUrl: "https://map.naver.com/p/search/%EC%86%A5%EA%B3%A0%EC%A7%91%20%EB%B3%91%EC%A0%90%EC%97%AD%EC%A0%90",
    lat: 37.206864,
    lng: 127.028166,
    thumb: "images/22_sotgojip.jpg",
    status: "visited",
    myRating: 3.0,
    naverRating: null
  },
  {
    id: "p23",
    name: "집밥",
    area: "동탄",
    category: "한식",
    oneLiner: "석우동 IT단지 김치찌개·제육볶음·두툼한 계란말이 조합",
    blogUrl: "https://blog.naver.com/dahee_hee/224478082660",
    naverMapUrl: "https://map.naver.com/p/search/%EC%A7%91%EB%B0%A5%20%EB%8F%99%ED%83%84%20%EC%84%9D%EC%9A%B0%EB%8F%99",
    lat: 37.225372,
    lng: 127.0727,
    thumb: "images/23_jipbap.jpg",
    status: "visited",
    myRating: 3.0,
    naverRating: null
  },
  {
    id: "p24",
    name: "명가포차",
    area: "동탄",
    category: "술집·포차",
    oneLiner: "동탄 북광장·남광장 사이, 매운 꽃게무침·마파두부·해물칼국수",
    blogUrl: "https://blog.naver.com/dahee_hee/224469564781",
    naverMapUrl: "https://map.naver.com/p/search/%EB%AA%85%EA%B0%80%ED%8F%AC%EC%B0%A8%20%EB%8F%99%ED%83%84",
    lat: 37.202908,
    lng: 127.072386,
    thumb: "images/24_myeongga-pocha.jpg",
    status: "visited",
    myRating: 4.0,
    naverRating: null
  },
  {
    id: "p25",
    name: "로일당",
    area: "수원·오산",
    category: "중식·아시안",
    oneLiner: "광교 카페거리 매운 불간짜장과 두툼한 탕수육",
    blogUrl: "https://blog.naver.com/dahee_hee/224465401730",
    naverMapUrl: "https://map.naver.com/p/search/%EB%A1%9C%EC%9D%BC%EB%8B%B9%20%EA%B4%91%EA%B5%90",
    lat: 37.294522,
    lng: 127.050853,
    thumb: "images/25_roildang.jpg",
    status: "visited",
    myRating: 3.0,
    naverRating: null
  },
  {
    id: "p26",
    name: "쿠우쿠우 수원병점점",
    area: "병점",
    category: "일식·초밥",
    oneLiner: "병점 초밥 뷔페, 평일 런치 25,900원·주차 편함",
    blogUrl: "https://blog.naver.com/dahee_hee/224461114538",
    naverMapUrl: "https://map.naver.com/p/search/%EC%BF%A0%EC%9A%B0%EC%BF%A0%EC%9A%B0%20%EC%88%98%EC%9B%90%EB%B3%91%EC%A0%90%EC%A0%90",
    lat: 37.206612,
    lng: 127.02841,
    thumb: "images/26_kuukuu.jpg",
    status: "visited",
    myRating: 3.0,
    naverRating: null
  },
  {
    id: "p27",
    name: "가파도 청보리밥 화성점",
    area: "병점",
    category: "한식",
    oneLiner: "청보리밥 정식·석쇠불고기·화덕고등어, 넓은 무료 주차",
    blogUrl: "https://blog.naver.com/dahee_hee/224457177898",
    naverMapUrl: "https://map.naver.com/p/search/%EA%B0%80%ED%8C%8C%EB%8F%84%20%EC%B2%AD%EB%B3%B4%EB%A6%AC%EB%B0%A5%20%ED%99%94%EC%84%B1%EC%A0%90",
    lat: 37.211099,
    lng: 127.035905,
    thumb: "images/27_gapado.jpg",
    status: "visited",
    myRating: 3.5,
    naverRating: null
  },
  {
    id: "p28",
    name: "갈비마루 병점본점",
    area: "병점",
    category: "고기·구이",
    oneLiner: "생갈비살·한돈양념구이에 2~3층 전용 주차, 가족 외식 룸",
    blogUrl: "https://blog.naver.com/dahee_hee/224454615417",
    naverMapUrl: "https://map.naver.com/p/search/%EA%B0%88%EB%B9%84%EB%A7%88%EB%A3%A8%20%EB%B3%91%EC%A0%90%EB%B3%B8%EC%A0%90",
    lat: 37.204133,
    lng: 127.031143,
    thumb: "images/28_galbimaru.jpg",
    status: "visited",
    myRating: 4.0,
    naverRating: null
  },
  {
    id: "p29",
    name: "더쉐프 한식뷔페",
    area: "동탄",
    category: "한식",
    oneLiner: "7,700원 가성비 한식뷔페, 조식·중식·석식 운영",
    blogUrl: "https://blog.naver.com/dahee_hee/224221626183",
    naverMapUrl: "https://map.naver.com/p/search/%EB%8D%94%EC%89%90%ED%94%84%20%ED%95%9C%EC%8B%9D%EB%B7%94%ED%8E%98%20%EB%8F%99%ED%83%84",
    lat: 37.221863,
    lng: 127.074913,
    thumb: "images/29_the-chef.jpg",
    status: "visited",
    myRating: 3.0,
    naverRating: null
  },
  {
    id: "p30",
    name: "가마솥순대국밥 오산은계점",
    area: "수원·오산",
    category: "한식",
    oneLiner: "오산 은계동 순대국·수육국, 즉석 솥밥 변경 가능",
    blogUrl: "https://blog.naver.com/dahee_hee/224215526050",
    naverMapUrl: "https://map.naver.com/p/search/%EA%B0%80%EB%A7%88%EC%86%A5%EC%88%9C%EB%8C%80%EA%B5%AD%EB%B0%A5%20%EC%98%A4%EC%82%B0%EC%9D%80%EA%B3%84%EC%A0%90",
    lat: 37.161979,
    lng: 127.074517,
    thumb: "images/30_gamasot-sundae.jpg",
    status: "visited",
    myRating: 3.0,
    naverRating: null
  },
  {
    id: "p31",
    name: "사철",
    area: "동탄",
    category: "한식",
    oneLiner: "동탄역 메가박스 건물 두루치기·감자탕·뼈다귀해장국 가성비 밥집",
    blogUrl: "https://blog.naver.com/dahee_hee/224213106375",
    naverMapUrl: "https://map.naver.com/p/search/%EC%82%AC%EC%B2%A0%20%EB%8F%99%ED%83%84%EC%97%AD%20%EB%91%90%EB%A3%A8%EC%B9%98%EA%B8%B0",
    lat: 37.19931,
    lng: 127.09019,
    thumb: "images/31_sacheol.jpg",
    status: "visited",
    myRating: 3.5,
    naverRating: null
  },
  {
    id: "p32",
    name: "하한정 동탄호수공원점",
    area: "동탄",
    category: "고기·구이",
    oneLiner: "숯불 수제 돼지갈비, 양념게장 추가·동탄호수공원 근처",
    blogUrl: "https://blog.naver.com/dahee_hee/224211794194",
    naverMapUrl: "https://map.naver.com/p/search/%ED%95%98%ED%95%9C%EC%A0%95%20%EB%8F%99%ED%83%84%ED%98%B8%EC%88%98%EA%B3%B5%EC%9B%90%EC%A0%90",
    lat: 37.170735,
    lng: 127.107264,
    thumb: "images/32_hahanjeong.jpg",
    status: "visited",
    myRating: 3.0,
    naverRating: null
  },
  {
    id: "p33",
    name: "사골식당",
    area: "동탄",
    category: "한식",
    oneLiner: "사골육수 진한 부대찌개·제육볶음, 밥 무한리필 착한가격업소",
    blogUrl: "https://blog.naver.com/dahee_hee/224210454924",
    naverMapUrl: "https://map.naver.com/p/search/%EC%82%AC%EA%B3%A8%EC%8B%9D%EB%8B%B9%20%EB%8F%99%ED%83%84",
    lat: 37.206625,
    lng: 127.111658,
    thumb: "images/33_sagol.jpg",
    status: "visited",
    myRating: null,
    naverRating: null
  },
  {
    id: "p34",
    name: "태평생고기",
    area: "동탄",
    category: "고기·구이",
    oneLiner: "숙성 암퇘지 생고기 삼겹살, 늦게까지 하는 2동탄 고기집",
    blogUrl: "https://blog.naver.com/dahee_hee/224207225719",
    naverMapUrl: "https://map.naver.com/p/search/%ED%83%9C%ED%8F%89%EC%83%9D%EA%B3%A0%EA%B8%B0%20%EB%8F%99%ED%83%84",
    lat: 37.169214,
    lng: 127.122534,
    thumb: "images/34_taepyeong-saenggogi.jpg",
    status: "visited",
    myRating: 3.0,
    naverRating: null
  },
  {
    id: "p35",
    name: "스시토로 동탄본점",
    area: "동탄",
    category: "일식·초밥",
    oneLiner: "모든 접시 1,900원 동탄역 가성비 회전초밥",
    blogUrl: "https://blog.naver.com/dahee_hee/224204514533",
    naverMapUrl: "https://map.naver.com/p/search/%EC%8A%A4%EC%8B%9C%ED%86%A0%EB%A1%9C%20%EB%8F%99%ED%83%84%EB%B3%B8%EC%A0%90",
    lat: 37.199457,
    lng: 127.090988,
    thumb: "images/35_sushitoro.jpg",
    status: "visited",
    myRating: null,
    naverRating: null
  },
  {
    id: "p36",
    name: "정희 동탄목동점",
    area: "동탄",
    category: "양식·퓨전",
    oneLiner: "강된장 케일쌈밥·깻잎 고등어 지짐밥, 2동탄 퓨전한식",
    blogUrl: "https://blog.naver.com/dahee_hee/224203143281",
    naverMapUrl: "https://map.naver.com/p/search/%EC%A0%95%ED%9D%AC%20%EB%8F%99%ED%83%84%EB%AA%A9%EB%8F%99%EC%A0%90",
    lat: 37.180359,
    lng: 127.123492,
    thumb: "images/36_jeonghui.jpg",
    status: "visited",
    myRating: 4.5,
    naverRating: null
  },
  {
    id: "p37",
    name: "콩쥐네",
    area: "동탄",
    category: "한식",
    oneLiner: "한원CC·플라자CC 근처 시골정식, 구수한 청국장+떡갈비",
    blogUrl: "https://blog.naver.com/dahee_hee/224197156725",
    naverMapUrl: "https://map.naver.com/p/search/%EC%BD%A9%EC%A5%90%EB%84%A4%20%ED%99%94%EC%84%B1",
    lat: 37.148724,
    lng: 127.128738,
    thumb: "images/37_kongjwine.jpg",
    status: "visited",
    myRating: null,
    naverRating: null
  },
  {
    id: "p38",
    name: "문정양꼬치 동탄점",
    area: "동탄",
    category: "고기·구이",
    oneLiner: "동탄 남광장 숯불 양갈비살 꼬치, 마파두부·온면 식사까지",
    blogUrl: "https://blog.naver.com/dahee_hee/224193166204",
    naverMapUrl: "https://map.naver.com/p/search/%EB%AC%B8%EC%A0%95%EC%96%91%EA%BC%AC%EC%B9%98%20%EB%8F%99%ED%83%84%EC%A0%90",
    lat: 37.200089,
    lng: 127.072007,
    thumb: "images/38_munjeong-yangkkoci.jpg",
    status: "visited",
    myRating: 3.0,
    naverRating: null
  },
  {
    id: "p39",
    name: "사천양양훠궈 본점",
    area: "수원·오산",
    category: "중식·아시안",
    oneLiner: "수원 인계동 마라 훠궈, 하이디라오 느낌을 부담 없는 가격에",
    blogUrl: "https://blog.naver.com/dahee_hee/224191948694",
    naverMapUrl: "https://map.naver.com/p/search/%EC%82%AC%EC%B2%9C%EC%96%91%EC%96%91%ED%9B%A0%EA%B6%88%20%EB%B3%B8%EC%A0%90%20%EC%88%98%EC%9B%90",
    lat: 37.264763,
    lng: 127.034791,
    thumb: "images/39_sacheon-yangyang.jpg",
    status: "visited",
    myRating: 3.5,
    naverRating: null
  },
  {
    id: "p40",
    name: "창심관 동탄점",
    area: "동탄",
    category: "고기·구이",
    oneLiner: "동탄 북광장 구워 주는 숯불 돼지고기집 — 다음에 가볼 곳!",
    blogUrl: "",
    naverMapUrl: "https://map.naver.com/p/search/%EC%B0%BD%EC%8B%AC%EA%B4%80%20%EB%8F%99%ED%83%84%EC%A0%90",
    lat: 37.205215,
    lng: 127.074260,
    thumb: "",
    status: "planned",
    myRating: null,
    naverRating: null
  },
  {
    id: "p41",
    name: "라성돌판오리구이 동탄점",
    area: "병점",
    category: "고기·구이",
    oneLiner: "잡내 없는 돌판 오리로스·주물럭 반반! 웰컴 동동주와 서비스 오리탕까지 알찬 곳",
    blogUrl: "https://blog.naver.com/dahee_hee/224529695503",
    naverMapUrl: "https://naver.me/G6Rey5QM",
    lat: 37.212861,
    lng: 127.052070,
    thumb: "images/41_raseong-duck.jpg",
    status: "visited",
    myRating: 4.5,
    naverRating: null
  },
  {
    id: "p42",
    name: "해담온 거북섬본점",
    area: "시흥",
    category: "한식",
    oneLiner: "거북섬 갓 지은 해산물 솥밥·직화 생선구이·해물장 한상 — 다음에 가볼 곳!",
    blogUrl: "",
    naverMapUrl: "https://naver.me/5dh1fzzA",
    lat: 37.321207,
    lng: 126.677772,
    thumb: "",
    status: "planned",
    myRating: null,
    naverRating: null
  },
  {
    id: "p43",
    name: "해돈집",
    area: "병점",
    category: "고기·구이",
    oneLiner: "병점 중심상가 제주 오겹살 한 판과 홍가리비 듬뿍 해물된장찌개, 새벽 4시까지 영업하는 노포 감성 고깃집",
    blogUrl: "https://blog.naver.com/dahee_hee/224537204139",
    naverMapUrl: "https://map.naver.com/p/search/%ED%95%B4%EB%8F%88%EC%A7%91%20%EB%B3%91%EC%A0%90",
    lat: 37.214120,
    lng: 127.040318,
    thumb: "images/43_haedonjip.jpg",
    status: "visited",
    myRating: null,
    naverRating: null
  },
  {
    id: "p44",
    name: "오투닭갈비 병점역점",
    area: "병점",
    category: "한식",
    oneLiner: "매콤한 낙지 닭갈비와 퐁신한 계란찜·주먹밥·볶음밥 조합, 알찬 셀프바가 매력인 병점역 맛집",
    blogUrl: "https://blog.naver.com/dahee_hee/224535819408",
    naverMapUrl: "https://map.naver.com/p/search/%EC%98%A4%ED%88%AC%EB%8B%AD%EA%B0%88%EB%B9%84%20%EB%B3%91%EC%A0%90%EC%97%AD%EC%A0%90",
    lat: 37.2061813,
    lng: 127.031209,
    thumb: "images/44_o2-dakgalbi.jpg",
    status: "visited",
    myRating: null,
    naverRating: null
  },
  {
    id: "p45",
    name: "온유담",
    area: "병점",
    category: "한식",
    oneLiner: "100% 국산콩으로 직접 만든 말차두부·수육·매콤순두부 미식큰상, 부모님 모시기 좋은 정갈한 두부 맛집",
    blogUrl: "https://blog.naver.com/dahee_hee/224540610330",
    naverMapUrl: "https://map.naver.com/p/search/%EC%98%A8%EC%9C%A0%EB%8B%B4%20%ED%99%94%EC%84%B1%EC%8B%9C",
    lat: 37.212019,
    lng: 127.055912,
    thumb: "images/45_onyudam.jpg",
    status: "visited",
    myRating: null,
    naverRating: null
  }
];
