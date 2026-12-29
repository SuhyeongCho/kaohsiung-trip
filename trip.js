// 여기만 고치면 지도 · 선 · 이동 시간이 같이 바뀌어요.
// 장소: 이름, 구글지도 검색어, 위도 · 경도, 사진 / 일정: [시각, 장소, 앞 장소에서 가는 방법(차 · 도보 · 차+배 · 도보+배+차)]
const TRIP = {
  title: "가오슝 3박 4일",
  places: {
    airport:   { name: "가오슝 공항", google: "高雄國際機場", at: [22.5750, 120.3519] },
    hotel:     { name: "호텔" }, // 아래 hotels 에서 고른 곳이 들어가요
    dome:      { name: "미려도역 빛의 돔", google: "美麗島站 高雄捷運", at: [22.63213, 120.30212], photo: "dome" },
    love:      { name: "아이허 유람선", google: "愛之船 國賓站 高雄", at: [22.62555, 120.28842], photo: "love" },
    chimei:    { name: "치메이 박물관", google: "奇美博物館", at: [22.93446, 120.22646], photo: "chimei" },
    sicao:     { name: "쓰차오 녹색터널", google: "四草綠色隧道", at: [23.01927, 120.13589], photo: "sicao" },
    anping:    { name: "안핑 나무집", google: "安平樹屋", at: [23.00403, 120.15974], photo: "anping" },
    oldst:     { name: "안핑 옛 거리", google: "安平老街", at: [23.00067, 120.16240], photo: "oldst" },
    fort:      { name: "안핑 고성", google: "安平古堡", at: [23.00161, 120.16057], photo: "fort" },
    shennong:  { name: "신농제 등불 골목", google: "神農街 臺南", at: [22.99780, 120.19601], photo: "shennong" },
    cijin:     { name: "치진섬", google: "旗津輪渡站", at: [22.61391, 120.26976], photo: "cijin" },
    lighthouse:{ name: "치허우 등대", google: "旗後燈塔", at: [22.61423, 120.26719], photo: "lighthouse" },
    church:    { name: "무지개 교회 해변", google: "旗津彩虹教堂", at: [22.60226, 120.27340], photo: "church" },
    consulate: { name: "옛 영국영사관", google: "打狗英國領事館官邸", at: [22.61884, 120.26698], photo: "consulate" },
    pier:      { name: "보얼예술특구", google: "駁二藝術特區", at: [22.61953, 120.28162], photo: "pier"},
    bridge:    { name: "대항교", google: "大港橋 高雄", at: [22.61784, 120.28387], photo: "bridge" },
    buddha:    { name: "불광산 불타기념관", google: "佛光山佛陀紀念館", at: [22.75480, 120.44650], photo: "buddha" },
    lotus:     { name: "용호탑", google: "龍虎塔 高雄", at: [22.68051, 120.29238], photo: "lotus" }
  },
  // 「전체」 탭 지도에 그릴 순서
  map: ["airport","hotel","sicao","shennong","buddha","lotus","airport"],
  ferry: { city: [22.61989, 120.27001], island: [22.61391, 120.26976] },
  days: [
    { date: "3/4 목", area: "시내 야경", color: "#D9482B",
      map: ["airport","hotel","dome","love"],
      before: [["08:30", "김포공항"], ["11:00", "김포 출발", "제주항공 7C6121"]],
      stops: [["13:15","airport"], ["15:00","hotel","차"], ["17:30","dome","차"], ["19:00","love","차"], ["20:30","hotel","차"]] },
    { date: "3/5 금", area: "타이난", color: "#13796F",
      map: ["sicao","anping","fort","oldst","shennong"],
      stops: [["09:30","hotel"], ["10:45","sicao","차"], ["13:30","anping","차"], ["14:45","fort","도보"], ["16:00","oldst","도보"], ["17:30","shennong","차"], ["19:30","hotel","차"]] },
    { date: "3/6 토", area: "항구 노을", color: "#2F5DA8", walk: true,
      map: ["鼓山輪渡站","cijin","lighthouse","church","cijin","鼓山輪渡站","consulate","pier","bridge"],
      stops: [["09:15","hotel"], ["10:00","cijin","차+배"], ["10:20","lighthouse","도보"], ["11:45","church","도보"], ["15:30","consulate","도보+배+차"], ["18:15","pier","차"], ["19:00","bridge","도보"], ["20:00","hotel","차"]] },
    { date: "3/7 일", area: "불광산 · 귀국", color: "#7D4A9C",
      map: ["hotel","buddha","lotus","airport"],
      stops: [["08:45","hotel"], ["09:30","buddha","차"], ["13:00","lotus","차"], ["14:30","airport","차"]],
      after: [["17:00", "가오슝 출발", "트리니티항공 TW672"], ["20:45", "인천 도착"]] }
  ],
  // 가격: 4인 총액, 트윈룸 2개 · 3박 · 세금 포함 · 조식 포함 · 무료 취소 (아고다 checked 날짜에 본 값)
  checked: "12/29",
  hotels: [
    { id: "chenai", name: "시티 스위트 체나이", star: 4, score: 8.6, price: 1492326, room: "33㎡ · 더블침대 2개", cancel: "3/2 전 무료 취소", good: "항구 바로 앞. 보얼예술특구와 대항교를 걸어서 가요", bad: "수영장이 없어요",
      google: "城市商旅真愛館 高雄", at: [22.6190, 120.2860], link: "https://www.agoda.com/ko-kr/city-suites-kaohsiung-chenai_2/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "marriott", name: "메리어트", star: 5, score: 9.1, price: 1801656, room: "46㎡ · 더블침대 2개", cancel: "3/4 전 무료 취소", good: "방이 넓고 수영장과 스파가 있어요. 쇼핑몰과 붙어 있어요", bad: "항구까지 차를 타야 해요",
      google: "高雄萬豪酒店", at: [22.65546, 120.30643], link: "https://www.agoda.com/ko-kr/kaohsiung-marriott-hotel/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "tai", name: "타이 어반 리조트", star: 5, score: 9.2, price: 2364510, room: "50㎡ · 더블침대 2개", cancel: "3/1 전 무료 취소", good: "평점이 가장 높고 방도 가장 넓어요. 옥외 수영장이 있어요", bad: "가장 비싸요. 조식을 빼면 1,616,748원이에요",
      google: "承億酒店 TAI Urban Resort 高雄", at: [22.60935, 120.30219], link: "https://www.agoda.com/ko-kr/h34124512/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" }
  ],
  // 고를 것: 첫 번째가 추천. day · stops · map 이 있으면 고를 때 그날 일정이 바뀌어요.
  choices: [
    { id: "fri", q: "금요일 타이난에서 뭘 볼까요?", options: [
      { t: "녹색터널 배", d: "맹그로브 숲을 배로 30분", photo: "sicao" },
      { t: "치메이 박물관", d: "유럽풍 건물과 정원", photo: "chimei", day: 1,
        stops: [["09:30","hotel"], ["10:30","chimei","차"], ["13:45","anping","차"], ["15:00","fort","도보"], ["16:00","oldst","도보"], ["17:30","shennong","차"], ["19:30","hotel","차"]],
        map: ["chimei","anping","fort","oldst","shennong"] } ] },
    { id: "sun", q: "일요일 공항 가기 전에는요?", options: [
      { t: "불광산 + 용호탑", d: "두 곳 다 보고 공항으로", photo: "lotus" },
      { t: "불광산만", d: "천천히 보고 여유 있게", photo: "buddha", day: 3,
        stops: [["08:45","hotel"], ["09:30","buddha","차"], ["14:15","airport","차"]], map: ["hotel","buddha","airport"] } ] },
    { id: "car", q: "타이난은 어떻게 갈까요?", options: [
      { t: "기사 딸린 차", d: "9시간 약 15만원, 호텔 앞에서 타요" },
      { t: "기차 + 택시", d: "더 싸지만 역에서 갈아타요" } ] }
  ],
  todo: ["호텔 예약", "금 · 일 차량 예약", "여권 유효기간 6개월 이상인지 보기", "2/26부터 대만 온라인 입국신고"]
};
