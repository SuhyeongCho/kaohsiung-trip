// 여기만 고치면 지도 · 선 · 이동 시간이 같이 바뀌어요.
// 장소: 이름, 위도, 경도, 사진 / 일정: [시각, 장소, 앞 장소에서 가는 방법(차 · 도보 · 차+배 · 도보+배+차)]
const TRIP = {
  title: "가오슝 3박 4일",
  places: {
    airport:   { name: "가오슝 공항", at: [22.5750, 120.3519] },
    hotel:     { name: "호텔", at: [22.60935, 120.30219] },
    dome:      { name: "미려도역 빛의 돔", at: [22.63213, 120.30212], photo: "dome" },
    love:      { name: "아이허 유람선", at: [22.62555, 120.28842], photo: "love" },
    sicao:     { name: "쓰차오 녹색터널", at: [23.01927, 120.13589], photo: "sicao" },
    anping:    { name: "안핑 나무집", at: [23.00403, 120.15974], photo: "anping", left: true, shift: [-4, -20] },
    oldst:     { name: "안핑 옛 거리", at: [23.00067, 120.16240], photo: "oldst", shift: [16, 4] },
    fort:      { name: "안핑 고성", at: [23.00161, 120.16057], photo: "fort", left: true, shift: [-14, 10] },
    shennong:  { name: "신농제 등불 골목", at: [22.99780, 120.19601], photo: "shennong" },
    cijin:     { name: "치진섬", at: [22.61391, 120.26976], photo: "cijin", shift: [8, 2] },
    lighthouse:{ name: "치허우 등대", at: [22.61423, 120.26719], photo: "lighthouse", left: true, shift: [-12, 4] },
    church:    { name: "무지개 교회 해변", at: [22.60226, 120.27340], photo: "church" },
    consulate: { name: "옛 영국영사관", at: [22.61884, 120.26698], photo: "consulate", left: true, shift: [-6, -4] },
    pier:      { name: "보얼예술특구", at: [22.61953, 120.28162], photo: "pier", shift: [2, -16]},
    bridge:    { name: "대항교", at: [22.61784, 120.28387], photo: "bridge", shift: [8, 10] },
    buddha:    { name: "불광산 불타기념관", at: [22.75480, 120.44650], photo: "buddha" },
    lotus:     { name: "용호탑", at: [22.68051, 120.29238], photo: "lotus" }
  },
  ferry: { city: [22.61989, 120.27001], island: [22.61391, 120.26976] },
  days: [
    { date: "3/4 목", area: "시내 야경", color: "#D9482B",
      before: [["08:30", "김포공항"], ["11:00", "김포 출발", "제주항공 7C6121"]],
      stops: [["13:15","airport"], ["15:00","hotel","차"], ["17:30","dome","차"], ["19:00","love","차"], ["20:30","hotel","차"]] },
    { date: "3/5 금", area: "타이난", near: true, color: "#13796F",
      stops: [["09:30","hotel"], ["10:45","sicao","차"], ["13:30","anping","차"], ["14:45","fort","도보"], ["16:00","oldst","도보"], ["17:30","shennong","차"], ["19:30","hotel","차"]] },
    { date: "3/6 토", area: "항구 노을", color: "#2F5DA8",
      stops: [["09:15","hotel"], ["10:00","cijin","차+배"], ["10:20","lighthouse","도보"], ["11:45","church","도보"], ["15:30","consulate","도보+배+차"], ["18:15","pier","차"], ["19:00","bridge","도보"], ["20:00","hotel","차"]] },
    { date: "3/7 일", area: "불광산 · 귀국", color: "#7D4A9C",
      stops: [["08:45","hotel"], ["09:30","buddha","차"], ["13:00","lotus","차"], ["14:30","airport","차"]],
      after: [["17:00", "가오슝 출발", "트리니티항공 TW672"], ["20:45", "인천 도착"]] }
  ]
};
