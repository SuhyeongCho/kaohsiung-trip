// 여기만 고치면 지도 · 선 · 이동 시간이 같이 바뀌어요.
// 장소: 이름, 구글지도 검색어, 위도 · 경도, 사진 / 일정: [시각, 장소, 앞 장소에서 가는 방법(차 · 도보 · 차+배 · 도보+배+차)]
const TRIP = {
  title: "가오슝 3박 4일",
  places: {
    airport:   { name: "가오슝 공항", google: "高雄國際機場", at: [22.5750, 120.3519] },
    hotel:     { name: "호텔", google: "承億酒店 TAI Urban Resort 高雄", at: [22.60935, 120.30219] },
    dome:      { name: "미려도역 빛의 돔", google: "美麗島站 高雄捷運", at: [22.63213, 120.30212], photo: "dome" },
    love:      { name: "아이허 유람선", google: "愛之船 國賓站 高雄", at: [22.62555, 120.28842], photo: "love" },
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
  ]
};
