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
    { date: "3/4 목", area: "시내 · 야시장 · 유람선", color: "#C96442",
      map: ["airport","hotel","sanfeng","dome","liuhe","love"],
      before: [["08:30", "김포공항"], ["11:00", "김포 출발", "제주항공 7C6121"]],
      stops: [["13:15","airport"], ["15:00","hotel","","짐 풀고 쉬어요"], ["17:00","sanfeng"], ["18:15","dome","도보"], ["18:45","liuhe","도보","저녁은 야시장에서"], ["20:15","love","지하철 + 도보 약 20분","강에서 보는 야경 · 20분쯤 타요"], ["21:15","hotel"]] },
    { date: "3/5 금", area: "영국영사관 · 보얼예술특구 · 치진섬 노을", color: "#3D6B8C", walk: true,
      map: ["pier","bridge","consulate","鼓山輪渡站","cijin","lighthouse","church"],
      stops: [["10:00","hotel"], ["10:45","consulate","","계단이 많아 아침에 먼저"], ["12:30","pier","경전철 + 도보 약 25분","구경하고 점심"], ["14:50","bridge","도보","15시에 다리가 돌아요"], ["15:50","cijin","경전철 + 배 약 40분","전기 자전거를 빌려 타도 돼요"], ["16:15","lighthouse","도보"], ["17:30","church","도보","해변에서 노을 · 저녁은 섬에서"], ["19:30","hotel"]] },
    { date: "3/6 토", area: "북쪽 · 궈마오 · 용호탑 · 야시장", color: "#5F7F52",
      map: ["hotel","guomao","lotus","ruifeng"],
      stops: [["11:00","hotel","","늦은 아침 먹고 출발"], ["12:00","guomao","","둥근 아파트 사진 · 근처에서 점심"], ["14:00","lotus","버스나 택시 약 15분","연지담 호숫가 산책 2시간쯤"], ["16:45","hotel","","잠깐 쉬어요"], ["18:30","ruifeng","","저녁은 야시장에서"], ["20:30","hotel"]] },
    { date: "3/7 일", area: "귀국", color: "#8C5E7A",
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
    lotus: ["R15", 20, "버스 + 지하철"], ruifeng: ["R14", 5, "지하철"], sanfeng: ["R11", 10, "지하철"], consulate: ["O1", 15, "지하철 + 도보"]
  },
  // 가격: 4인 총액, 트윈룸 2개 · 3박 · 세금 포함 · 무료 취소 (아고다 checked 날짜에 본 값). 순서가 추천순
  checked: "1/1", budget: 1200000, draft: "kindness", // 가안: 두 곳 중 먼저 꼽은 곳
  hotels: [
    { id: "kindness", name: "카인드니스 호텔 치서안", star: 3, score: 9.1, price: 1038366, bf: true, room: "30㎡ · 더블침대 1개(슈페리어 더블)", cancel: "3/2 전 무료 취소", good: "평점이 가장 높아요. 조식에 오후 간식 · 야식까지 줘요. 미려도역과 류허 야시장을 걸어서 가요", bad: "트윈룸(24㎡)은 이 날짜에 아고다에서 매진이에요. 남은 방은 둘이 한 침대를 써야 해요",
      google: "同愛街30號 高雄 新興區", at: [22.6356191, 120.3006612], link: "https://www.agoda.com/ko-kr/kindness-hotel-qixian/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" },
    { id: "cloud", name: "더 클라우드 호텔", star: 3, score: 8.4, price: 1125276, bf: true, room: "26㎡ · 더블침대 2개(패밀리룸)", cancel: "3/1 전 무료 취소", good: "미려도역과 류허 야시장 바로 옆이에요. 패밀리룸은 방마다 침대가 2개라 각자 침대를 써요. 옥상에 세탁기가 있어요", bad: "트윈룸(16㎡)은 이 날짜에 아고다에서 매진이에요. 더블룸(15㎡ · 침대 1개) 2개로 하면 754,530원이에요",
      google: "民主路18號 高雄 新興區", at: [22.6332584, 120.3001245], link: "https://www.agoda.com/ko-kr/the-cloud-hotel/hotel/kaohsiung-tw.html?checkIn=2027-03-04&los=3&rooms=2&adults=4&children=0&currency=KRW" }
  ],
  choices: [],
  todo: ["호텔 예약", "공항에서 교통카드(이카통) 사기", "여권 유효기간 6개월 이상인지 보기", "2/26부터 대만 온라인 입국신고"]
};
