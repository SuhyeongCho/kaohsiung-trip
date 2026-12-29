// 여기만 고치면 지도 · 이동 시간이 같이 바뀌어요. 차 없이 대중교통으로 다녀요.
// 장소: 이름, 구글지도 검색어, 위도 · 경도, 사진 / 일정: [시각, 장소, 앞 장소에서 가는 방법]. 방법을 비우면 호텔 오가는 길이라 reach 로 계산해요. "도보" 는 거리로 계산해요.
const TRIP = {
  title: "가오슝 3박 4일",
  places: {
    airport:   { name: "가오슝 공항", google: "高雄國際機場", at: [22.5750, 120.3519] },
    hotel:     { name: "호텔" }, // 아래 hotels 에서 고른 곳이 들어가요
    dome:      { name: "미려도역 빛의 돔", google: "美麗島站 高雄捷運", at: [22.63213, 120.30212], photo: "dome" },
    liuhe:     { name: "류허 야시장", google: "六合夜市 高雄", at: [22.632315, 120.299811], photo: "liuhe" },
    ruifeng:   { name: "루이펑 야시장", google: "瑞豐夜市", at: [22.666245, 120.299365], photo: "ruifeng" },
    sanfeng:   { name: "삼봉궁", google: "三鳳宮 高雄", at: [22.6361306, 120.2940674], photo: "sanfeng" },
    love:      { name: "아이허 유람선", google: "愛之船 國賓站 高雄", at: [22.62555, 120.28842], photo: "love" },
    cijin:     { name: "치진섬", google: "旗津輪渡站", at: [22.61391, 120.26976], photo: "cijin" },
    lighthouse:{ name: "치허우 등대", google: "旗後燈塔", at: [22.61423, 120.26719], photo: "lighthouse" },
    church:    { name: "무지개 교회 해변", google: "旗津彩虹教堂", at: [22.60226, 120.27340], photo: "church" },
    consulate: { name: "옛 영국영사관", google: "打狗英國領事館官邸", at: [22.61884, 120.26698], photo: "consulate" },
    pier:      { name: "보얼예술특구", google: "駁二藝術特區", at: [22.61953, 120.28162], photo: "pier"},
    bridge:    { name: "대항교", google: "大港橋 高雄", at: [22.61784, 120.28387], photo: "bridge" },
    guomao:    { name: "궈마오 아파트", google: "果貿社區 高雄", at: [22.6700416, 120.2879756], photo: "guomao" },
    lotus:     { name: "용호탑", google: "龍虎塔 高雄", at: [22.68051, 120.29238], photo: "lotus" }
  },
  // 「전체」 탭 지도에 그릴 순서
  map: ["airport","hotel","sanfeng","pier","cijin","lotus","airport"],
  ferry: { city: [22.61989, 120.27001], island: [22.61391, 120.26976] },
  days: [
    { date: "3/4 목", area: "시내 · 삼봉궁 · 야시장", color: "#D9482B",
      map: ["airport","hotel","sanfeng","dome","liuhe"],
      before: [["08:30", "김포공항"], ["11:00", "김포 출발", "제주항공 7C6121"]],
      stops: [["13:15","airport"], ["15:00","hotel","","짐 풀고 쉬어요"], ["17:00","sanfeng"], ["18:15","dome","도보"], ["18:45","liuhe","도보","저녁은 야시장에서"], ["20:30","hotel"]] },
    { date: "3/5 금", area: "보얼예술특구 · 치진섬 노을", color: "#2F5DA8", walk: true,
      map: ["pier","bridge","consulate","鼓山輪渡站","cijin","lighthouse","church"],
      stops: [["10:00","hotel"], ["10:45","pier"], ["12:00","bridge","도보","이 근처에서 점심"], ["14:00","consulate","경전철 + 도보 약 25분"], ["15:45","cijin","도보 + 배 약 25분"], ["16:00","lighthouse","도보"], ["17:15","church","도보","해변에서 노을 · 저녁은 섬에서"], ["19:30","hotel"]] },
    { date: "3/6 토", area: "북쪽 · 궈마오 · 용호탑 · 야시장", color: "#13796F",
      map: ["hotel","guomao","lotus","ruifeng"],
      stops: [["11:00","hotel","","늦은 아침 먹고 출발"], ["12:00","guomao","","둥근 아파트 사진 · 근처에서 점심"], ["14:30","lotus","버스나 택시 약 15분","연지담 호숫가 산책"], ["18:30","ruifeng","버스 + 지하철 약 30분","저녁은 야시장에서"], ["20:30","hotel"]] },
    { date: "3/7 일", area: "귀국", color: "#7D4A9C",
      map: ["hotel","airport"],
      stops: [["12:00","hotel","","체크아웃 · 점심과 기념품"], ["14:00","airport"]],
      after: [["17:00", "가오슝 출발", "트리니티항공 TW672"], ["20:45", "인천 도착"]] }
  ],
  // 지하철역: l 은 노선(R 레드 · O 오렌지, 미려도역에서 갈아타요), n 은 역 번호
  stations: {
    R4:  { name: "공항역", at: [22.5704, 120.3420] },
    R8:  { name: "싼둬상권역", at: [22.61415, 120.30442] },
    R9:  { name: "중앙공원역", at: [22.62486, 120.30107] },
    R10: { name: "미려도역", at: [22.63213, 120.30212] },
    R11: { name: "가오슝역", at: [22.6394, 120.3021] },
    R12: { name: "허우이역", at: [22.647738, 120.30322] },
    R13: { name: "아오즈디역", at: [22.65713, 120.30308] },
    R14: { name: "쥐단역", at: [22.665621, 120.303256] },
    R15: { name: "생태원구역", at: [22.6772, 120.3062] },
    R16: { name: "쭤잉역", at: [22.6873, 120.3075] },
    O1:  { name: "하마싱역", at: [22.62139, 120.27444] },
    O2:  { name: "옌청푸역", at: [22.624155, 120.284077] },
    O4:  { name: "시의회역", at: [22.628968, 120.294628] }
  },
  // 호텔에서 오갈 때: 내리는 역, 역에서 더 걸리는 분, 타는 것
  reach: {
    airport: ["R4", 5, "지하철"], dome: ["R10", 0, "지하철"], liuhe: ["R10", 3, "지하철"], love: ["O4", 12, "지하철 + 도보"],
    cijin: ["O1", 25, "지하철 + 배"], church: ["O1", 50, "도보 + 배 + 지하철"], pier: ["O2", 8, "지하철"], bridge: ["O2", 13, "도보 + 지하철"], guomao: ["R14", 20, "지하철 + 버스"],
    lotus: ["R15", 20, "버스 + 지하철"], ruifeng: ["R14", 5, "지하철"], sanfeng: ["R11", 10, "지하철"]
  },
  // 가격: 4인 총액, 트윈룸 2개 · 3박 · 세금 포함 · 무료 취소 (아고다 checked 날짜에 본 값). 순서가 추천순
  checked: "12/29", budget: 1200000,
  hotels: [
    { id: "la", name: "라 호텔 베이스볼", star: 3, score: 8.9, price: 1252350, bf: true, room: "23㎡ · 싱글침대 2개", cancel: "3/3 전 무료 취소", good: "미려도역 바로 옆이라 어디든 가기 쉽고 류허 야시장도 걸어서 가요. 3성급인데 평점이 높아요", bad: "야구를 주제로 꾸민 작은 호텔이에요. 수영장 같은 시설은 없어요",
      google: "南華路136號 高雄 新興區", at: [22.633272, 120.3029438], link: "https://www.agoda.com/ko-kr/la-hotel-baseball-theme-hall/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "hu", name: "후 하우스", star: 4, score: 8.0, price: 1210980, bf: true, room: "23㎡ · 싱글침대 2개", cancel: "3/2 전 무료 취소", good: "미려도역 옆이고 4성급이에요. 류허 야시장도 걸어서 가요", bad: "평점이 가장 낮아요",
      google: "七賢二路11號 高雄 新興區", at: [22.634356, 120.301406], link: "https://www.agoda.com/ko-kr/hu-house_2/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "starhaus", name: "스타하우스", star: 4, score: 9.1, price: 1155534, bf: true, room: "29㎡ · 싱글침대 2개", cancel: "2/25 전 무료 취소", good: "예산 안에서 평점이 가장 높아요. 아이허 강과 항구 사이예요", bad: "지하철역까지 14분 걸어요",
      google: "喜達絲飯店 高雄", at: [22.620257, 120.295555], link: "https://www.agoda.com/ko-kr/starhaus-hotel/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "fullon", name: "풀론", star: 4, score: 8.4, price: 950634, bf: false, room: "33㎡ · 싱글침대 2개", cancel: "3/2 전 무료 취소", good: "가장 싸고 방이 넓어요. 보얼예술특구와 아이허 강을 걸어서 가요. 수영장이 있어요", bad: "조식은 따로예요(1인 하루 23,454원). 방이 낡았다는 후기가 있어요",
      google: "高雄福容大飯店", at: [22.621303, 120.287553], link: "https://www.agoda.com/ko-kr/fullon-hotel-kaohsiung/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "hie", name: "홀리데이 인 익스프레스 러브리버", star: 3, score: 8.6, price: 1223670, bf: true, room: "28㎡ · 큰 침대 1개 또는 싱글침대 2개", cancel: "3/2 전 무료 취소", good: "보얼예술특구와 아이허 강을 걸어서 가요. 환불 불가로 하면 978,882원이에요", bad: "침대가 트윈으로 확정되지 않아요. 예약할 때 요청해야 해요",
      google: "大智路129號 高雄 鹽埕區", at: [22.6233317, 120.2863409], link: "https://www.agoda.com/ko-kr/f-hotel-kaohsiung/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "watermark", name: "워터마크 메인 스테이션", star: 3, score: 8.8, price: 1083618, bf: true, room: "26㎡ · 싱글침대 2개", cancel: "환불 불가", good: "가오슝역 바로 앞이고 조식 포함으로 예산 안이에요", bad: "이 값은 환불이 안 돼요. 무료 취소 트윈 값은 못 봤어요",
      google: "安寧街437號 高雄 三民區", at: [22.6402779, 120.3038163], link: "https://www.agoda.com/ko-kr/watermark-hotel-kaohsiung-main-station/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "midtown", name: "미드타운 리처드슨", star: 4, score: 8.5, price: 1330722, bf: true, room: "15㎡ · 싱글침대 2개 · 창밖 전망 없음", cancel: "2/23 전 무료 취소", good: "지하철역이 가깝고 공항에서 한 번에 와요", bad: "방이 가장 작아요. 조식을 빼면 1,261,068원이에요",
      google: "博愛一路338號 高雄 三民區", at: [22.650411, 120.303849], link: "https://www.agoda.com/ko-kr/hotel-midtown-richardson-kaohsiung-bo-ai/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "hilai", name: "그랜드 하이라이", star: 5, score: 9.0, price: 1565286, bf: true, room: "33㎡ · 싱글침대 2개 · 항구 전망", cancel: "3/1 전 무료 취소", good: "5성급 중 가장 싸요. 수영장이 있고 스타하우스 바로 옆이에요", bad: "조식을 빼면 1,326,198원이에요",
      google: "漢來大飯店 高雄", at: [22.619517, 120.296636], link: "https://www.agoda.com/ko-kr/grand-hi-lai-hotel/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "chenai", name: "시티 스위트 체나이", star: 4, score: 8.6, price: 1492326, bf: true, room: "33㎡ · 더블침대 2개", cancel: "3/2 전 무료 취소", good: "항구 바로 앞. 보얼예술특구와 대항교를 걸어서 가요", bad: "지하철역까지 11분 걸어요. 수영장이 없어요",
      google: "城市商旅真愛館 高雄", at: [22.6190, 120.2860], link: "https://www.agoda.com/ko-kr/city-suites-kaohsiung-chenai_2/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "nikko", name: "닛코", star: 5, score: 9.2, price: 1947630, bf: true, room: "36㎡ · 싱글침대 2개", cancel: "3/3 전 무료 취소", good: "평점이 높고 공항에서 가장 가까워요", bad: "조식을 빼면 1,518,774원이에요",
      google: "高雄日航酒店", at: [22.609897, 120.305487], link: "https://www.agoda.com/ko-kr/hotel-nikko-kaohsiung/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "marriott", name: "메리어트", star: 5, score: 9.1, price: 1801656, bf: true, room: "46㎡ · 더블침대 2개", cancel: "3/4 전 무료 취소", good: "방이 넓고 수영장과 스파가 있어요. 쇼핑몰과 붙어 있어요", bad: "항구와 치진섬이 멀어요",
      google: "高雄萬豪酒店", at: [22.65546, 120.30643], link: "https://www.agoda.com/ko-kr/kaohsiung-marriott-hotel/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "tai", name: "타이 어반 리조트", star: 5, score: 9.2, price: 2364510, bf: true, room: "50㎡ · 더블침대 2개", cancel: "3/1 전 무료 취소", good: "방이 가장 넓어요. 옥외 수영장이 있어요", bad: "가장 비싸요. 조식을 빼면 1,616,748원이에요",
      google: "承億酒店 TAI Urban Resort 高雄", at: [22.60935, 120.30219], link: "https://www.agoda.com/ko-kr/h34124512/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" }
  ],
  // 고를 것: 첫 번째가 추천. day · stops · map 이 있으면 고를 때 그날 일정이 바뀌어요.
  choices: [
    { id: "d1", q: "첫날 야시장 다음에는요?", options: [
      { t: "바로 숙소로", d: "비행기 탄 날이라 일찍 쉬어요", photo: "liuhe" },
      { t: "아이허 유람선", d: "강에서 보는 야경. 20분쯤 타요", photo: "love", day: 0,
        stops: [["13:15","airport"], ["15:00","hotel"], ["17:00","sanfeng"], ["18:15","dome","도보"], ["18:45","liuhe","도보"], ["20:15","love","지하철 + 도보 약 20분"], ["21:15","hotel"]], map: ["airport","hotel","sanfeng","dome","liuhe","love"] } ] }
  ],
  todo: ["호텔 예약", "공항에서 교통카드(이카통) 사기", "루이펑 야시장 여는 날 보기(월 · 수 쉼)", "여권 유효기간 6개월 이상인지 보기", "2/26부터 대만 온라인 입국신고"]
};
