{
const S = window.SITE, P = S.profile;
const $ = (q, r = document) => r.querySelector(q);
const page = document.body.dataset.page;
const md = t => t.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/==(.+?)==/g, "<mark>$1</mark>");
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>';
const ico = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>',
};

/* ---------- chrome ---------- */
const nav = $("#nav");
const homeHref = page === "home" ? "" : "index.html";
nav.innerHTML = `<div class="wrap">
  <a class="logo" href="index.html"><i>P</i>${P.en.toLowerCase()}</a>
  <ul>${[["About", "#about"], ["Skills", "#skills"], ["What I do", "#focus"], ["Experience", "#experience"], ["Teaching", "#teaching"], ["Projects", "#projects"], ["Contact", "#contact"]]
    .map(([t, h]) => `<li><a href="${homeHref}${h}">${t}</a></li>`).join("")}</ul>
  <a class="btn solid" href="resume.html">이력서 ${ico.doc}</a></div>`;
const onScroll = () => nav.classList.toggle("sc", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

$("#footer").innerHTML = `<div class="wrap">
  <a class="logo" href="index.html" style="justify-content:center;color:#eceee9;margin-bottom:12px"><i style="background:#eceee9;color:#111318">P</i>${P.en.toLowerCase()}</a>
  <div><a href="${P.linkedin}">LinkedIn</a><a href="${P.notion}">Notion</a><a href="mailto:${P.email}">${P.email}</a></div>
  <div style="margin-top:8px">© 2026 ${P.name} (${P.en}). 고객 원천 데이터·개인정보·회사 기밀 수치는 싣지 않았습니다.</div></div>`;

const reveal = () => {
  const els = document.querySelectorAll(".rv:not(.in)");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach(e => io.observe(e));
};

/* ---------- mock screens (예시 화면 · 가상 데이터) ---------- */
const frame = (url, inner, v = "") => `<div class="bw ${v}"><div class="bar"><i></i><i></i><i></i><span class="url">${url}</span></div>${inner}</div>`;
const side = (brand, items, on) => `<div class="side"><div class="brand">${brand}</div>${items.map((t, i) => `<span class="${i === on ? "on" : ""}">${t}</span>`).join("")}</div>`;
const grade = g => `<span class="g ${{ 위험: "r", 경고: "y", 주의: "b", 정상: "n" }[g]}">${g}</span>`;

const MOCK = {
  qaDash: () => frame("qa-dashboard · 리스크 개요", `<div class="app">${side("miso QA", ["개요", "상담원 리스크", "통화 원문", "판정 규칙", "표본 검수", "토큰 비용"], 1)}
    <div class="main"><h4>상담원 리스크 · 오늘 <small>당일 3분 이상 통화 전수 판정</small></h4>
    <div class="tiles"><div class="tile"><small>판정 통화</small><b>412</b></div><div class="tile"><small>필수 안내 누락</small><b>23</b><em class="dn">▲4</em></div><div class="tile"><small>표본 검수 일치</small><b>91%</b></div><div class="tile"><small>코칭 대상</small><b>6명</b></div></div>
    <table class="mt"><tr><th>상담원</th><th>통화</th><th>누락 항목</th><th>리스크</th><th>코칭 순위</th></tr>
    ${[["김O현", 38, "위약금 안내", "위험", 1], ["이O준", 29, "사은품 환수", "경고", 2], ["박O은", 41, "설치 확정 주체", "경고", 3], ["최O민", 33, "—", "주의", 4], ["정O우", 36, "—", "정상", "—"]]
      .map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${grade(r[3])}</td><td>${r[4]}</td></tr>`).join("")}</table></div></div>`),
  transcript: () => frame("qa-dashboard · 통화 원문", `<div class="main"><h4>통화 원문 · 화자분리 <small>12월 10일 14:22 · 6분 41초 · 상담원 김O현</small></h4>
    <div class="two"><div>
      <div class="bub a"><small>상담원 · 00:42</small>요금제는 월 3만 원대로 내려가시고요, 설치는 이번 주 금요일 오후로 잡아 드릴게요.</div>
      <div class="bub c"><small>고객 · 00:58</small>기존 거 해지하면 따로 돈 나가는 건 없죠?</div>
      <div class="bub a flag"><small>상담원 · 01:03 · 누락 의심</small>네, 그건 저희가 다 처리해 드려요.</div>
      <div class="bub c"><small>고객 · 01:11</small>사은품은 언제 와요?</div>
      <div class="bub a"><small>상담원 · 01:15</small>개통 확인되면 2주 안에 발송됩니다. ***-****-1234 번호로 안내 문자 드릴게요.</div></div>
    <div><b style="font-size:12px">항목별 판정</b>
      ${[["위약금 안내", "r", "누락"], ["사은품 환수 조건", "y", "불충분"], ["설치 확정 주체", "n", "충족"], ["반론 대응", "n", "충족"], ["펜딩 사유 기록", "b", "해당 없음"]]
        .map(([t, c, v]) => `<div class="chk"><span>${t}</span><span class="g ${c}">${v}</span></div>`).join("")}
      <div class="att" style="margin-top:10px;font-size:11.5px"><b>Multi-Agent 보정</b><br>01:03 발화는 위약금 질문에 대한 답이지만 금액·조건 안내가 없어 ‘누락’으로 판정합니다.</div></div></div></div>`),
  leadtime: () => frame("lookerstudio · 정산 리드타임", `<div class="main"><h4>정산 리드타임 · 최근 3개월 <small>HubSpot · 백메가 · 시트 조인</small></h4>
    <div class="tiles"><div class="tile"><small>평균 리드타임</small><b>18.7일</b></div><div class="tile"><small>상담신청→개통</small><b>11.0일</b></div><div class="tile"><small>개통→정산</small><b>7.7일</b></div><div class="tile"><small>미정산 딜</small><b>57</b><em class="dn">▲9</em></div></div>
    <div class="two"><div><b style="font-size:12px">파트너별 단계 리드타임 (일)</b>
      ${[["파트너 A", 9.1, 6.2], ["파트너 B", 10.4, 7.9], ["파트너 C", 13.8, 9.5], ["파트너 D", 11.2, 6.8]]
        .map(([n, a, b]) => `<div class="hb"><span>${n}</span><div class="meter" style="display:flex"><i style="width:${a / 25 * 100}%"></i><i style="width:${b / 25 * 100}%;background:#9fb4ff"></i></div><span>${(a + b).toFixed(1)}</span></div>`).join("")}
      <div style="font-size:11px;color:#6b7280;margin-top:6px">■ 개통까지 <span style="color:#9fb4ff">■</span> 정산까지</div></div>
    <div><b style="font-size:12px">정합성 검증 · 오늘</b>
      ${[["시트 간 키 누락", "3건", "y"], ["산식 불일치", "1건", "r"], ["재유입 딜", "12건", "b"], ["당일 미시도 딜", "8건", "y"]]
        .map(([t, v, c]) => `<div class="chk"><span>${t}</span><span class="g ${c}">${v}</span></div>`).join("")}</div></div></div>`),
  slackAlert: () => frame("Slack · #ops-alert", `<div class="slack">${side("miso", ["# ops-alert", "# settlement", "# conversion", "# qa-coaching"], 0)}
    <div class="main"><div class="msg"><div class="av bot">GA</div><div><div class="nm">이상거래 탐지 봇 <small>오전 9:00 · GitHub Actions</small></div>
      <div class="att warn"><b>[일일 이상거래] 12/10 탐지 4건</b><br>· 등록→접수 10분 미만 2건 (파트너 C)<br>· 접수 취소 후 재접수 1건<br>· 동일 연락처 재접수 1건<br><span style="color:#6b7280">시트 ‘이상거래_1210’ 탭에 상세 기록</span></div></div></div>
    <div class="msg"><div class="av bot">ST</div><div><div class="nm">정산 파이프라인 <small>오전 9:05</small></div>
      <div class="att">정산 동기화 완료 · 신규 정산 38건 · 미정산 구간 ‘개통 확인 대기’ 21건</div></div></div></div></div>`),
  slackBot: () => frame("Slack · #conversion", `<div class="slack">${side("miso", ["# conversion", "# ops-alert", "# qa-coaching", "conversion-bot"], 0)}
    <div class="main"><div class="msg"><div class="av">운</div><div><div class="nm">운영 매니저 <small>오전 10:12</small></div>@conversion-bot 어제 전환율 왜 떨어졌어?</div></div>
    <div class="msg"><div class="av bot">CB</div><div><div class="nm">conversion-bot <small>오전 10:12</small></div>
      어제 전환율은 <b>14.2%</b>로 7일 평균보다 <b class="dn">3.1%p</b> 낮습니다.
      <div class="att"><b>요인 분해</b>
      <div class="hb"><span>리드 구성</span><div class="meter"><i style="width:55%"></i></div><span>-1.7p</span></div>
      <div class="hb"><span>당일 미시도</span><div class="meter"><i style="width:32%"></i></div><span>-1.0p</span></div>
      <div class="hb"><span>상담원 편차</span><div class="meter"><i style="width:13%"></i></div><span>-0.4p</span></div>
      <span style="color:#6b7280;font-size:11px">기준: 전환 = 개통 접수 / 유효 리드 · 산식 v3</span></div>
      <div style="margin-top:6px">외부 제휴 리드 비중이 평소보다 높았고, 오후 유입 리드 8건이 당일 미시도로 남았습니다. 리포트 초안을 <u>#conversion-report</u>에 올렸어요.</div></div></div></div></div>`),
  mcpTools: () => `<div class="code"><span class="c"># Claude ↔ MCP 서버 툴 호출 흐름 (예시)</span>
<span class="k">tool</span> callog.query_conversion(date=<span class="s">"2026-12-10"</span>, group_by=[<span class="s">"lead_source"</span>])
<span class="k">tool</span> callog.untried_leads(date=<span class="s">"2026-12-10"</span>)
<span class="k">tool</span> qa.agent_risk(window=<span class="s">"7d"</span>)
<span class="k">tool</span> metrics.definition(name=<span class="s">"conversion_rate"</span>)   <span class="c"># 분모·산식 고정</span>
<span class="k">→</span> answer: 요인 분해 + 리포트 초안 + 코칭 우선순위</div>`,
  landing: () => `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px">${[
    ["120% 차액보상", "다른 곳보다 비싸면<br>차액의 120%를 돌려드려요", "보상 기준: 신청 접수 당일 · 개통 후 24시간 내 청구"],
    ["대체 사은품", "원하는 사은품이 없다면<br>같은 가치로 바꿔 드려요", "사은품 품절 시 동일 금액 대체 · 환수 조건 안내"],
    ["이번 달 프로모션", "인터넷+TV 결합<br>설치 당일 혜택", "지역별 설치 가능 여부를 바로 조회합니다"]]
    .map(([b, h, p]) => `<div class="phone"><div class="lp-h"><small>${b}</small><h5>${h}</h5><p>정책 문구와 같은 기준으로 관리</p></div><div class="lp-b"><div>${p}</div><div>설치 가능 지역 확인 · V-World</div><div class="cta">상담 신청하기</div></div></div>`).join("")}</div>`,
  crm: () => frame("partner-crm · 리드", `<div class="app">${side("Partner CRM", ["리드", "활동", "계약", "정산", "통계", "설정"], 0)}
    <div class="main"><div class="tabs"><span class="on">전체 리드</span><span>오늘 유입</span><span>미시도</span><span>계약 대기</span></div>
    <table class="mt"><tr><th>유입 토큰</th><th>파트너</th><th>지역</th><th>단계</th><th>최근 활동</th></tr>
    ${[["t_7Kx2", "파트너 A", "서울 강서", "계약", "SMS 발송 · 10:41"], ["t_Q9m4", "파트너 C", "경기 수원", "상담", "통화 3분 12초 · 10:18"], ["t_b3Lp", "에이전트 07", "인천 부평", "리드", "랜딩 유입 · 09:55"], ["t_Zr81", "파트너 B", "서울 송파", "정산", "정산 확정 · 어제"]]
      .map(r => `<tr><td><code>${r[0]}</code></td><td>${r[1]}</td><td>${r[2]}</td><td>${grade({ 계약: "주의", 상담: "경고", 리드: "주의", 정산: "정상" }[r[3]]).replace(/>.*</, ">" + r[3] + "<")}</td><td>${r[4]}</td></tr>`).join("")}</table>
    <div class="att" style="margin-top:10px;font-size:11.5px"><b>activity_log</b> · 10:41 SMS 발송(NHN Cloud) → 10:42 Slack 알림 → 10:44 단계 변경 ‘상담→계약’</div></div></div>`),
  gui: () => `<div class="win"><div class="tt"><span>암호화 원장 분할·병합 v1.4</span><span>— ☐ ✕</span></div><div class="bd">
    <div class="fld"><span>원장 파일</span><input value="NPS_원장_2026-03.xlsx" readonly><button>찾기</button></div>
    <div class="fld"><span>비밀번호</span><input value="••••••••" readonly><span></span></div>
    <div class="fld"><span>분할 기준</span><input value="브랜드 · 1,000건 단위" readonly><button>설정</button></div>
    <div class="prog"><i></i></div>
    <div class="log">[10:02:11] 메모리에서 복호화 완료 (35,000행)<br>[10:02:14] 브랜드별 분할 24개 파일<br>[10:02:19] 원본 파일 디스크 저장 없음 ✓</div>
    <div style="display:flex;gap:6px;justify-content:flex-end"><button>병합</button><button>분할 실행</button></div></div></div>`,
  streamlit: () => frame("ops-intel · VOC 위험 등급", `<div class="app">${side("운영 인텔리전스", ["VOC 위험 등급", "CSAT", "인입 예측", "WFM 시뮬레이션", "상담사 군집", "퍼널"], 0)}
    <div class="main"><h4>브랜드별 VOC 위험 등급 <small>Z-Score · CRI</small></h4>
    <table class="mt"><tr><th>브랜드</th><th>부정 비율</th><th>CRI</th><th>등급</th><th>조치 가이드</th></tr>
    ${[["브랜드 A", "31%", 2.8, "위험", "배송 지연 스크립트"], ["브랜드 B", "22%", 1.9, "경고", "환불 기준 재안내"], ["브랜드 C", "14%", 1.1, "주의", "모니터링"], ["브랜드 D", "8%", 0.4, "정상", "—"]]
      .map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${grade(r[3])}</td><td>${r[4]}</td></tr>`).join("")}</table></div></div>`),
  slaSheet: () => frame("Sheets · 3PL SLA 모니터링", `<div class="main sheet"><table class="mt"><tr><th></th><th>3PL 협력사</th><th>출고</th><th>지연</th><th>지연율</th><th>SLA</th><th>리마인드</th></tr>
    ${[["2", "협력사 A", 1240, 62, "5.0%", "충족", "—"], ["3", "협력사 B", 980, 121, "12.3%", "미달", "자동 발송 09:00"], ["4", "협력사 C", 1530, 88, "5.8%", "충족", "—"], ["5", "협력사 D", 610, 54, "8.9%", "경계", "자동 발송 09:00"]]
      .map(r => `<tr class="${r[5] === "미달" ? "hl" : ""}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td>${r[6]}</td></tr>`).join("")}</table></div>`),
};
/* 화면마다 다른 도구처럼 보이도록 모양을 따로 잡은 예시 화면 */
Object.assign(MOCK, {
  qaDash: () => {
    const items = ["위약금", "사은품 환수", "설치 주체", "반론 대응", "펜딩 사유"];
    const rows = [["김O현", [3, 2, 0, 1, 0]], ["이O준", [0, 3, 1, 0, 1]], ["박O은", [1, 0, 3, 1, 0]], ["최O민", [0, 1, 0, 2, 0]], ["정O우", [0, 0, 0, 0, 1]], ["한O서", [1, 1, 0, 0, 0]]];
    return frame("qa-dashboard", `<div class="qd">
    <div class="qd-top"><b>miso QA</b><span class="on">리스크 히트맵</span><span>통화 원문</span><span>표본 검수</span><span>토큰 비용</span><em>12월 10일 · 3분↑ 412건</em></div>
    <div class="qd-body"><div class="qd-kpi">
      <div><small>필수 안내 누락</small><b>23</b><i class="dn">+4 vs 어제</i></div>
      <div><small>표본 검수 일치율</small><b>91%</b><i class="up">+2%p</i></div>
      <div><small>코칭 대상</small><b>6명</b><i>우선순위 자동 산정</i></div>
      <div class="ring" style="--p:78"><span>78%</span><small>판정 완료</small></div></div>
    <div class="hm"><div></div>${items.map(t => `<div class="hx">${t}</div>`).join("")}
      ${rows.map(([n, v]) => `<div class="hn">${n}</div>${v.map(x => `<div class="hc l${x}">${x || ""}</div>`).join("")}`).join("")}</div></div></div>`, "dk");
  },
  transcript: () => {
    const segs = [[0, 6, "a"], [6, 11, "c"], [11, 19, "a"], [19, 22, "c"], [22, 31, "a", 1], [31, 36, "c"], [36, 52, "a"], [52, 58, "c"], [58, 72, "a"], [72, 78, "c"], [78, 100, "a"]];
    return frame("qa-dashboard · 통화 원문", `<div class="main"><h4>통화 원문 · 화자분리 <small>14:22 · 6분 41초 · 상담원 김O현</small></h4>
    <div class="wave">${segs.map(([a, b, s, f]) => `<i class="${s}${f ? " f" : ""}" style="left:${a}%;width:${b - a}%"></i>`).join("")}<span class="ph" style="left:24%"></span></div>
    <div class="wl"><span><i class="a"></i>상담원</span><span><i class="c"></i>고객</span><span><i class="f"></i>누락 의심 구간</span></div>
    <div class="two"><div>
      <div class="bub c"><small>고객 · 00:58</small>기존 거 해지하면 따로 돈 나가는 건 없죠?</div>
      <div class="bub a flag"><small>상담원 · 01:03 · 누락 의심</small>네, 그건 저희가 다 처리해 드려요.</div>
      <div class="bub c"><small>고객 · 01:11</small>사은품은 언제 와요?</div>
      <div class="bub a"><small>상담원 · 01:15</small>개통 확인되면 2주 안에 발송됩니다. ***-****-1234 번호로 안내 문자 드릴게요.</div></div>
    <div><b style="font-size:12px">항목별 판정</b>
      ${[["위약금 안내", "r", "누락"], ["사은품 환수 조건", "y", "불충분"], ["설치 확정 주체", "n", "충족"], ["반론 대응", "n", "충족"]]
        .map(([t, c, v]) => `<div class="chk"><span>${t}</span><span class="g ${c}">${v}</span></div>`).join("")}
      <div class="att" style="margin-top:8px;font-size:11.5px"><b>Multi-Agent 보정</b><br>위약금 질문에 금액·조건 안내가 없어 ‘누락’으로 판정</div></div></div></div>`);
  },
  leadtime: () => frame("Looker Studio · 정산 리드타임 리포트", `<div class="lt">
    <div class="lt-h"><div><b>정산 리드타임 리포트</b><small>HubSpot · 백메가 · 시트 조인 · 최근 3개월</small></div><span class="lt-f">기간: 9/10 – 12/10 ▾</span><span class="lt-f">파트너: 전체 ▾</span></div>
    <div class="steps"><div><small>상담신청</small><b>1,284</b></div><i><b>11.0일</b>개통까지</i><div><small>개통</small><b>903</b></div><i><b>7.7일</b>정산까지</i><div class="end"><small>정산 완료</small><b>846</b></div></div>
    <div class="lt-g"><div><b style="font-size:12px">주차별 평균 리드타임 (일)</b>
      <svg viewBox="0 0 300 110" class="ltc">${[0, 1, 2, 3].map(k => `<line x1="0" x2="300" y1="${10 + k * 30}" y2="${10 + k * 30}" stroke="#e8eaed"/>`).join("")}
        ${[17.2, 18.1, 19.6, 18.4, 21.3, 19.0, 18.2, 17.6, 18.9, 18.7, 19.4, 18.1].map((v, k, a) => { const x = k * 27 + 4, y = 110 - (v - 14) * 11; return (k ? `<line x1="${(k - 1) * 27 + 4}" y1="${110 - (a[k - 1] - 14) * 11}" x2="${x}" y2="${y}" stroke="#1e8e3e" stroke-width="2"/>` : "") + `<circle cx="${x}" cy="${y}" r="2.6" fill="#1e8e3e"/>`; }).join("")}</svg></div>
    <div><b style="font-size:12px">멈춘 구간 · 오늘</b>${[["개통 확인 대기", 21], ["정산 서류 누락", 14], ["파트너 시트 미입력", 13], ["산식 불일치", 1]].map(([t, v]) => `<div class="hb"><span>${t}</span><div class="meter"><i style="width:${v / 21 * 100}%;background:#1e8e3e"></i></div><span>${v}건</span></div>`).join("")}</div></div></div>`),
  slackAlert: () => `<div class="lock"><div class="lock-t"><b>9:01</b><small>12월 11일 목요일</small></div>
    ${[["Slack · #ops-alert", "이상거래 탐지 봇", "[일일 이상거래] 12/10 탐지 4건 — 등록→접수 10분 미만 2건(파트너 C), 취소 후 재접수 1건, 동일 연락처 재접수 1건", "지금"],
       ["Slack · #settlement", "정산 파이프라인", "정산 동기화 완료 · 신규 정산 38건 · 미정산 ‘개통 확인 대기’ 21건", "4분 전"],
       ["GitHub", "Actions · daily-anomaly", "✓ Run #212 succeeded in 1m 48s", "5분 전"]]
      .map(([a, t, b, w]) => `<div class="nt"><div class="nt-h"><span>${a}</span><span>${w}</span></div><b>${t}</b><p>${b}</p></div>`).join("")}</div>`,
  mcpTools: () => `<div class="term"><div class="term-b"><i></i><i></i><i></i><span>claude — ~/miso-callog</span></div><div class="term-x">
<span class="tg">&gt;</span> 어제 전환율 떨어진 원인 상담원·리드 소스별로 봐줘

<span class="tb">●</span> callog-mcp<span class="tm"> · </span>query_conversion<span class="tm">(date: "2026-12-10", group_by: ["lead_source"])</span>
  <span class="tm">⎿ 6 rows · 외부 제휴 비중 41% (7일 평균 28%)</span>
<span class="tb">●</span> callog-mcp<span class="tm"> · </span>untried_leads<span class="tm">(date: "2026-12-10")</span>
  <span class="tm">⎿ 당일 미시도 8건 · 모두 17시 이후 유입</span>
<span class="tb">●</span> metrics-mcp<span class="tm"> · </span>definition<span class="tm">(name: "conversion_rate")</span>
  <span class="tm">⎿ 개통 접수 / 유효 리드 · 산식 v3</span>

<span class="tw">●</span> 전환율 14.2%(-3.1%p). 리드 구성 -1.7p, 당일 미시도 -1.0p,
  상담원 편차 -0.4p. 리포트 초안을 #conversion-report에 올릴까요?</div></div>`,
  crm: () => frame("partner-crm · 파이프라인", `<div class="kb-top"><b>Partner CRM</b>${["리드", "활동", "계약", "정산", "통계", "설정"].map((t, i) => `<span class="${i ? "" : "on"}">${t}</span>`).join("")}<input value="🔍 전화·토큰·파트너 검색" readonly></div>
    <div class="kb">${[["리드", "#94a3b8", [["t_b3Lp", "에이전트 07", "인천 부평", "랜딩 유입 · 09:55"], ["t_M2qa", "파트너 A", "서울 마포", "SMS 열람 · 09:31"]]],
      ["상담", "#f59e0b", [["t_Q9m4", "파트너 C", "경기 수원", "통화 3분 12초 · 10:18"]]],
      ["계약", "#3b82f6", [["t_7Kx2", "파트너 A", "서울 강서", "SMS 발송 · 10:41"], ["t_Hp0e", "파트너 B", "부산 해운대", "서류 확인 · 어제"]]],
      ["정산", "#10b981", [["t_Zr81", "파트너 B", "서울 송파", "정산 확정 · 어제"]]]]
      .map(([h, c, cs]) => `<div class="kc"><div class="kh" style="--c:${c}">${h}<em>${cs.length}</em></div>${cs.map(([t, p, r, a]) => `<div class="kd"><code>${t}</code><b>${p}</b><span>${r}</span><small>${a}</small></div>`).join("")}</div>`).join("")}</div>
    <div class="kl">activity_log · 10:41 SMS 발송(NHN Cloud) → 10:42 Slack 알림 → 10:44 단계 변경 ‘상담 → 계약’</div>`),
  landing: () => `<div class="lps">
    <div class="phone"><div class="lp-h"><small>120% 차액보상</small><h5>다른 곳보다 비싸면<br>차액의 120%를 돌려드려요</h5><p>신청 접수 당일 기준</p></div><div class="lp-b"><div>보상 기준: 신청 접수 당일 · 개통 후 24시간 내 청구</div><div class="cta">상담 신청하기</div></div></div>
    <div class="phone p2"><div class="p2-h"><span>대체 사은품</span><h5>원하는 사은품이 없어도<br>같은 가치로 바꿔 드려요</h5></div><div class="p2-g">${["무선청소기", "에어프라이어", "상품권", "공기청정기"].map(t => `<div><i></i>${t}</div>`).join("")}</div><div class="lp-b"><div class="cta" style="background:#ff6b3d">사은품 고르기</div></div></div>
    <div class="phone p3"><div class="p3-h"><small>12월 프로모션</small><h5>인터넷 + TV<br>설치 당일 혜택</h5><div class="p3-c">D-20</div></div><div class="lp-b"><div>📍 설치 가능 지역 조회 · V-World</div><div>주소를 입력하면 바로 확인합니다</div><div class="cta" style="background:#0f172a">우리 집 조회하기</div></div></div></div>`,
  streamlit: () => frame("ops-intel", `<div class="st"><div class="st-s"><b>운영 인텔리전스</b><small>페이지</small>${["VOC 위험 등급", "CSAT", "인입 예측", "WFM 시뮬레이션", "상담사 군집"].map((t, i) => `<span class="${i ? "" : "on"}">${t}</span>`).join("")}
      <small>임계치 (Z-Score)</small><div class="sl"><i style="left:62%"></i></div><small>채널</small><div class="ms"><em>콜 ✕</em><em>채팅 ✕</em><em>게시판 ✕</em></div></div>
    <div class="st-m"><h5>🚨 브랜드별 VOC 위험 등급</h5><p>TF-IDF + LR 감성분류 · CRI 복합위험지수</p>
      <div class="st-k">${[["위험 브랜드", "2", "+1"], ["부정 비율", "18.4%", "+3.2%"], ["CSAT", "4.21", "-0.08"]].map(([a, b, c]) => `<div><small>${a}</small><b>${b}</b><i class="dn">${c[0] === "+" ? "↑" : "↓"} ${c}</i></div>`).join("")}</div>
      <div class="st-b">${[["A", 2.8], ["B", 1.9], ["C", 1.1], ["D", 0.4], ["E", 0.9], ["F", 2.2]].map(([n, v]) => `<div><i style="height:${v / 3 * 100}%;background:${v > 2 ? "#ff4b4b" : v > 1.5 ? "#ffa421" : "#83c9ff"}"></i><span>${n}</span></div>`).join("")}</div></div></div>`),
  slaSheet: () => frame("Sheets · 3PL SLA 모니터링", `<div class="gs"><div class="gs-t"><b>3PL SLA 모니터링</b><span>파일 수정 보기 삽입 서식 데이터 도구 확장 프로그램</span></div>
    <div class="gs-f"><span>fx</span>=IF(E3&gt;10%,"미달",IF(E3&gt;8%,"경계","충족"))</div>
    <table class="gs-g"><tr><th></th>${"ABCDEFG".split("").map(c => `<th>${c}</th>`).join("")}</tr>
    <tr><th>1</th><td>협력사</td><td>출고</td><td>지연</td><td>지연율</td><td>SLA</td><td>리마인드</td><td>담당</td></tr>
    ${[["협력사 A", 1240, 62, "5.0%", "충족", "—"], ["협력사 B", 980, 121, "12.3%", "미달", "09:00 자동 발송"], ["협력사 C", 1530, 88, "5.8%", "충족", "—"], ["협력사 D", 610, 54, "8.9%", "경계", "09:00 자동 발송"]]
      .map((r, k) => `<tr><th>${k + 2}</th>${r.map((c, j) => `<td class="${j === 4 ? { 충족: "ok", 경계: "wa", 미달: "ba" }[c] : ""}">${c}</td>`).join("")}<td>운영</td></tr>`).join("")}</table>
    <div class="gs-tabs"><span class="on">SLA_12월</span><span>채권_리마인드</span><span>수불부_검증</span></div></div>`),
});
const CAP = {
  qaDash: "miso-qa-dashboard · 상담원 리스크 개요", transcript: "통화 원문 · 화자분리와 항목별 판정", leadtime: "정산 리드타임 대시보드", slackAlert: "이상거래 일일 알림 (Slack)",
  slackBot: "conversion-bot 자연어 질의 응답", mcpTools: "MCP 툴 호출 흐름", landing: "인하우스 랜딩 3종 (모바일)", crm: "파트너 영업 CRM · 파이프라인 보드와 activity_log",
  gui: "암호화 원장 GUI 툴 (Tkinter · EXE)", streamlit: "Streamlit 운영 인텔리전스 · VOC 위험 등급", slaSheet: "3PL SLA 모니터링 시트",
};

Object.assign(MOCK, {
  deploy: () => frame("Cloudflare Pages · offer-landing", `<div class="cf">
    <div class="cf-h"><b>offer-landing</b><span>offer-landing · Production</span></div>
    <div class="cf-tabs"><span class="on">Deployments</span><span>Metrics</span><span>Custom domains</span><span>Settings</span></div>
    ${[["main", "차액보상 청구 기한 문구 정책 기준으로 수정", "a41f9c2", "2분 전", "Production"], ["main", "대체 사은품 카드 품절 상태 표시", "7c03be1", "어제", "Production"], ["promo-12", "12월 프로모션 D-day 배너 · CTA A안", "e92d4a0", "2일 전", "Preview"], ["main", "모바일 섹션 간격 · 폰트 크기 조정", "1b8e7f3", "3일 전", "Production"]]
      .map(([br, m, h, t, env]) => `<div class="cf-r"><span class="cf-s">✓</span><div><b>${m}</b><small><code>${br}</code> · ${h} · ${t}</small></div><span class="cf-e ${env === "Preview" ? "pv" : ""}">${env}</span></div>`).join("")}</div>`),
  crmApi: () => `<div class="api"><div class="api-col"><small>내부 데이터</small>
      ${[["랜딩 고유 토큰", "전화·지역·파트너명 인코딩"], ["PostgreSQL", "CRM 쓰기 DB"], ["MySQL", "상품 DB · 읽기전용"]].map(([a, b]) => `<div class="api-n in"><b>${a}</b><span>${b}</span></div>`).join("")}</div>
    <div class="api-mid"><div class="api-core"><b>Flask 백오피스</b><span>리드 · 활동 · 계약 · 정산 · 통계 · 설정</span><em>activity_log</em></div></div>
    <div class="api-col"><small>외부 API</small>
      ${[["NHN Cloud SMS", "고객 안내 문자"], ["V-World", "지역 조회"], ["Slack", "실시간 알림봇"], ["OpenAI API", "정책 · 조회 챗봇"]].map(([a, b]) => `<div class="api-n ex"><b>${a}</b><span>${b}</span></div>`).join("")}</div></div>`,
});
CAP.deploy = "Cloudflare Pages 배포 이력"; CAP.crmApi = "CRM 백오피스 · 내부 DB와 외부 API 연동 구조";

/* ---------- 08 안드로이드 CTI 앱 ---------- */
Object.assign(MOCK, {
  ctiStatus: () => frame("cti-admin · 단말 현황", `<div class="app">${side("CTI", ["단말 현황", "수집 로그", "통화기록", "문자", "설정"], 0)}
    <div class="main"><h4>단말 현황 · 오늘 <small>법인폰 수집 상태</small></h4>
    <div class="tiles"><div class="tile"><small>수집 단말</small><b>1</b></div><div class="tile"><small>오늘 녹음</small><b>24</b></div><div class="tile"><small>문자</small><b>138</b></div><div class="tile"><small>마지막 수신</small><b>2분 전</b></div></div>
    <table class="mt"><tr><th>단말</th><th>상태</th><th>마지막 통화 수집</th><th>녹음</th><th>문자</th><th>배터리</th></tr>
    <tr><td>Galaxy A16 · 단말1</td><td><span class="g n">수집 중</span></td><td>14:02</td><td>24</td><td>138</td><td>78%</td></tr>
    <tr><td>Galaxy A16 · 단말2</td><td><span class="g y">설정 대기</span></td><td>—</td><td>0</td><td>0</td><td>—</td></tr></table>
    <div class="att" style="margin-top:10px;font-size:11.5px"><b>보정 스캔</b><br>부팅 직후 서비스가 뜨기까지의 공백 사이에 시작된 통화도, 서비스 시작 시 녹음 폴더와 통화기록을 훑어 채웁니다.</div></div></div>`),
  ctiFlow: () => `<div class="api"><div class="api-col"><small>단말 (Kotlin)</small>
      ${[["통화 상태", "통화 중 · 벨울림 · 종료"], ["통화기록", "방향 · 시각 · 통화시간"], ["삼성 자동녹음", "MediaStore + FileObserver"], ["SMS / MMS", "본문 텍스트만"]].map(([a, b]) => `<div class="api-n in"><b>${a}</b><span>${b}</span></div>`).join("")}</div>
    <div class="api-mid"><div class="api-core"><b>Supabase ingest</b><span>단말 토큰 검증 → 서명 URL 발급</span><em>Edge Function</em></div></div>
    <div class="api-col"><small>저장 · 확인</small>
      ${[["Google 드라이브", "통화녹취 폴더"], ["PostgreSQL", "통화기록 · 문자"], ["관리자 화면", "Cloudflare Workers"]].map(([a, b]) => `<div class="api-n ex"><b>${a}</b><span>${b}</span></div>`).join("")}</div></div>`,
});
CAP.ctiStatus = "CTI 관리자 화면 · 단말별 수집 현황";
CAP.ctiFlow = "단말 → Supabase ingest → 드라이브·관리자 화면 구조";

/* ---------- 10 모바일 오가닉 전환 플로우 화면설계 · 프로토타입 ---------- */
Object.assign(MOCK, {
  organicProto: () => `<div class="lps ofs">
    <div class="phone"><div class="lp-h"><small>진입 배너</small><h5>지금 필요한 혜택만<br>첫 화면에 바로</h5><p>모바일 오가닉 전환 플로우</p></div><div class="lp-b"><div>1분이면 내 조건 확인</div><div>단계별 안내로 이어짐</div><div class="cta">내 조건 확인하기</div></div></div>
    <div class="phone"><div class="lp-h" style="background:linear-gradient(160deg,#111827,#334155)"><small>실행 로드맵</small><h5>조건 확인부터<br>신청까지 한 번에</h5><p>01 → 02 → 03</p></div><div class="lp-b"><div>01 내 조건 확인</div><div>02 상품 비교·선택</div><div class="cta">03 신청 완료</div></div></div>
    <div class="phone"><div class="lp-h" style="background:linear-gradient(160deg,#0f766e,#14b8a6)"><small>다단계 화면설계</small><h5>화면마다 무엇을<br>보여 줄지 정리</h5><p>화면설계서 · 상태 · 분기</p></div><div class="lp-b"><div>Step 1 · 조건 입력</div><div>Step 2 · 결과 확인</div><div class="cta">Step 3 · 신청 완료</div></div></div></div>`,
  organicFlow: () => `<div class="api"><div class="api-col"><small>설계 흐름</small>
      <div class="api-n in"><b>진입 배너</b><span>전환 이유를 첫 화면에</span></div>
      <div class="api-n in"><b>실행 로드맵</b><span>단계별 안내</span></div>
      <div class="api-n in"><b>다단계 화면설계서</b><span>화면 · 상태 · 분기</span></div></div>
    <div class="api-mid"><div class="api-core"><b>Figma + Claude 듀엣</b><span>화면설계 · 프로토타입</span><em>단독 설계</em></div></div>
    <div class="api-col"><small>산출물</small>
      <div class="api-n ex"><b>화면설계서</b><span>단계별 화면 정리</span></div>
      <div class="api-n ex"><b>모바일 프레임 다수</b><span>휴대폰 보기용 프로토타입</span></div>
      <div class="api-n ex"><b>개발 인계 대기</b><span>설계 산출물 단계</span></div></div></div>`,
});
CAP.organicProto = "모바일 오가닉 전환 플로우 · 진입 배너·실행 로드맵·다단계 화면 (예시 화면)";
CAP.organicFlow = "화면설계 → 프로토타입 설계 흐름 (예시 화면)";

/* ---------- 11 오운완 코치 · 12 QueryDash ---------- */
Object.assign(MOCK, {
  oowoanChat: () => `<div class="term"><div class="term-b"><i></i><i></i><i></i><span>claude — oowoan-coach</span></div><div class="term-x">
<span class="tg">&gt;</span> 오늘 벤치 80kg 4세트 8회, 인클라인덤벨 20 3x12 했어

<span class="tb">●</span> oowoan-coach<span class="tm"> · </span>log_workout<span class="tm">(text: "벤치 80 4x8, 인클라인덤벨 20 3x12")</span>
  <span class="tm">⎿ 2종목 · 볼륨 3,640kg · 벤치 추정 1RM 101kg · PR</span>
<span class="tb">●</span> oowoan-coach<span class="tm"> · </span>get_insight<span class="tm">(type: "balance")</span>
  <span class="tm">⎿ 가슴 비중 높음 · 등 운동 주 1회</span>

<span class="tw">●</span> 벤치 PR을 갱신했어요. 이번 주는 등 운동을 한 번 더 넣어 균형을 맞춰 볼까요?</div></div>`,
  queryDash: () => frame("querydash · 쿼리 편집기", `<div class="app">${side("QueryDash", ["쿼리", "대시보드", "알림", "데이터소스"], 0)}
    <div class="main"><h4>일별 가입자 <small>PostgreSQL · 읽기 전용</small></h4>
    <div class="att" style="font-family:monospace;font-size:11.5px">SELECT date_trunc('day', created_at) AS day, count(*) AS signups<br>FROM users WHERE created_at &gt;= {{ from }} GROUP BY 1 ORDER BY 1</div>
    <table class="mt" style="margin-top:10px"><tr><th>day</th><th>signups</th></tr>
    <tr><td>12-08</td><td>41</td></tr><tr><td>12-09</td><td>58</td></tr><tr><td>12-10</td><td>47</td></tr></table>
    <div class="att" style="margin-top:10px;font-size:11.5px"><b>알림</b> · signups &lt; 30 이면 확인 · 60분마다 검사</div></div></div>`),
});
CAP.oowoanChat = "오운완 코치 · 자연어 기록과 MCP Tool 호출";
CAP.queryDash = "QueryDash · 쿼리 편집기와 결과 (예시 화면)";

/* ---------- hero picture ---------- */
const heroSvg = () => {
  const src = [["녹취 파일", "Whisper · pyannote"], ["상담원 인사", "입퇴사 · 근속"], ["HubSpot 딜", "리드 · 딜 단계"], ["백메가 정산", "파트너 시트"]];
  const out = [["Claude", "자연어 조회"], ["Slack 봇", "알림 · 리포트"], ["QA 대시보드", "리스크 · 코칭"]];
  const ys = [70, 170, 270, 370], oy = [110, 220, 330];
  return `<svg viewBox="0 0 640 540" role="img" aria-label="4개 소스가 콜로그 DB와 MCP 서버를 거쳐 Claude, Slack 봇, QA 대시보드로 이어지는 파이프라인">
  <defs><linearGradient id="db" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4d74ff"/><stop offset="1" stop-color="#1f45d6"/></linearGradient>
  <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="currentColor" opacity=".13"/></pattern></defs>
  <rect width="640" height="540" fill="url(#dots)" style="color:var(--ink)"/>
  ${ys.map(y => `<path class="flowl" d="M186 ${y + 26} C 240 ${y + 26}, 230 255, 268 255" fill="none" stroke="#2f5bff" stroke-width="2" stroke-dasharray="6 7" opacity=".75"/>`).join("")}
  ${oy.map(y => `<path class="flowl" d="M470 255 C 500 255, 490 ${y + 26}, 516 ${y + 26}" fill="none" stroke="#2f5bff" stroke-width="2" stroke-dasharray="6 7" opacity=".75"/>`).join("")}
  <path class="flowl" d="M372 255 H 400" stroke="#2f5bff" stroke-width="2" stroke-dasharray="6 7"/>
  ${src.map(([a, b], i) => `<g transform="translate(26 ${ys[i]})"><rect width="160" height="52" rx="12" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><rect x="4" y="48" width="152" height="8" rx="4" fill="var(--ink)" opacity=".08"/>
    <text x="16" y="23" font-size="15" font-weight="700" fill="var(--ink)">${a}</text><text x="16" y="41" font-size="11.5" fill="var(--mute)">${b}</text></g>`).join("")}
  <g transform="translate(268 190)"><ellipse cx="52" cy="122" rx="54" ry="12" fill="var(--ink)" opacity=".1"/>
    <path d="M0 18 V 102 A52 16 0 0 0 104 102 V 18" fill="url(#db)"/><ellipse cx="52" cy="18" rx="52" ry="16" fill="#8aa4ff"/>
    <path d="M0 50 A52 16 0 0 0 104 50 M0 78 A52 16 0 0 0 104 78" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
    <text x="52" y="72" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">콜로그 DB</text>
    <text x="52" y="152" text-anchor="middle" font-size="11.5" fill="var(--mute)">상담원 · 기간 · 리드 조인 키</text></g>
  <g transform="translate(400 228)"><rect width="70" height="54" rx="12" fill="var(--ink)"/><text x="35" y="33" text-anchor="middle" font-size="16" font-weight="800" fill="var(--bg)" font-family="Space Grotesk,sans-serif">MCP</text></g>
  ${out.map(([a, b], i) => `<g transform="translate(516 ${oy[i]})"><rect width="110" height="52" rx="12" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/>
    <circle cx="96" cy="12" r="4" fill="#2f5bff"/><text x="12" y="23" font-size="14" font-weight="700" fill="var(--ink)">${a}</text><text x="12" y="41" font-size="11" fill="var(--mute)">${b}</text></g>`).join("")}
  <g transform="translate(26 462)"><rect width="588" height="52" rx="14" fill="var(--ink)"/>
    <text x="20" y="32" font-size="14" font-weight="700" fill="var(--bg)">당일 3분↑ 통화 전수 판정</text>
    <text x="568" y="32" text-anchor="end" font-size="13" fill="var(--bg)" opacity=".7">리드타임 18.7일 분해 · 35,000건 8h → 30m</text></g>
  <style>.flowl{animation:fl 1.6s linear infinite}@keyframes fl{to{stroke-dashoffset:-26}}@media(prefers-reduced-motion:reduce){.flowl{animation:none}}</style></svg>`;
};

const shotImg = s => `<img src="${s.src}" alt="${s.alt || s.cap}" width="3200" height="1800" loading="lazy" decoding="async">`;
const projCard = p => `<a class="pcard rv" href="project.html#${p.id}">
  <div class="shot${p.shots && p.shots.length ? " pic" : ""}">${p.shots && p.shots.length ? shotImg(p.shots[0]) : (["landing", "organicProto", "mcpTools", "gui", "slackAlert", "crmApi"].includes(p.mocks[0]) ? `<div style="transform:scale(.72);transform-origin:top center">${MOCK[p.mocks[0]]()}</div>` : MOCK[p.mocks[0]]())}</div>
  <div class="body"><div class="meta"><span><b>${p.no}</b> · ${p.org}</span><span>${p.period}</span></div>
  <h3>${p.title}</h3><p>${p.sub}</p>
  <div class="kp">${p.kpis.map(k => `<span><b>${k[0]}</b>${k[1]}</span>`).join("")}</div></div></a>`;

/* ---------- home ---------- */
if (page === "home") {
  $("#hero").innerHTML = `<div class="wrap"><div>
    <div class="who"><img class="av-s" src="assets/img/profile.jpg" alt="" width="34" height="34"><b>${P.name}</b><span>${P.title}</span><span>${P.city}</span></div>
    <p class="tagline">${P.tagline}</p>
    <h1>${P.headline[0]}<br><mark>${P.headline[1]}</mark>${P.headline[2]}</h1>
    <p class="lede">${P.lede}</p>
    <div class="row"><a class="btn solid" href="#projects">프로젝트 보기 ${arrow.replace("<svg", '<svg width="16" height="16"')}</a><a class="btn" href="resume.html">이력서</a><a class="btn" href="mailto:${P.email}" aria-label="이메일">${ico.mail}</a></div>
  </div><div class="stage rv">${heroSvg()}</div></div>`;
  $("#about-body").innerHTML = `<div>${P.about.map(t => `<p>${md(t)}</p>`).join("")}</div>
    <div class="facts"><img class="photo" src="assets/img/profile.jpg" alt="${P.name} 프로필 사진" width="600" height="780">${P.facts.map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join("")}
    <div><span>연락처</span><b>${P.phone}<br>${P.email}</b></div></div>`;
  $("#skills-body").innerHTML = S.skills.map(([h, xs]) => `<div class="skill rv"><h3>${h}</h3><div class="chips">${xs.map(x => `<span class="chip">${x}</span>`).join("")}</div></div>`).join("");
  $("#focus-body").innerHTML = S.focus.map(([h, p, t], i) => `<div class="fcard rv"><span class="k">0${i + 1}</span><h3>${h}</h3><p>${p}</p><div class="chips">${t.map(x => `<span class="chip">${x}</span>`).join("")}</div></div>`).join("");
  $("#exp-body").innerHTML = S.experience.map(e => `<div class="ti rv ${e.now ? "now" : ""}"><div class="tcard">
    <div class="ttop"><h3>${e.org}${e.teach ? '<span class="tag-teach">강의</span>' : ""}</h3><span class="per">${e.period} · ${e.city}</span></div>
    <div class="role">${e.role}</div><p>${e.desc}</p>${e.items.length ? `<ul>${e.items.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}</div></div>`).join("");
  $("#teach-body").innerHTML = S.teaching.map(t => `<div class="tc rv"><div class="tc-top"><span class="org">${t.org}</span><span class="per">${t.period}</span></div>
    <h3>${t.title}</h3><div class="role">${t.role}</div><p>${t.desc}</p>
    <ul>${t.points.map(x => `<li>${x}</li>`).join("")}</ul><div class="chips">${t.tags.map(x => `<span class="chip">${x}</span>`).join("")}</div></div>`).join("");
  $("#proj-body").innerHTML = S.projects.map(projCard).join("");
  $("#cov-body").innerHTML = `<table class="cov stack"><thead><tr><th>스택</th><th>적용 내용</th><th>프로젝트</th></tr></thead><tbody>${S.coverage.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table>`;
  $("#contact-row").innerHTML = `<a class="btn acc" href="mailto:${P.email}">${ico.mail} ${P.email}</a><a class="btn" href="${P.linkedin}">LinkedIn ${ico.out}</a><a class="btn" href="${P.notion}">Notion ${ico.out}</a><a class="btn" href="resume.html">이력서 ${ico.doc}</a>`;
}

/* ---------- project detail ---------- */
if (page === "project") {
  const render = () => {
    const id = location.hash.slice(1);
    const i = Math.max(0, S.projects.findIndex(p => p.id === id));
    const p = S.projects[i], prev = S.projects[(i + S.projects.length - 1) % S.projects.length], next = S.projects[(i + 1) % S.projects.length];
    document.title = `${p.title} · ${P.name}`;
    const secs = ["핵심 요약", "배경과 문제 정의", "문제 해결 방안", "파이프라인", "성과 측정", "기대 효과"];
    let fig = 0;
    const figs = ms => ms.map(m => `<figure>${MOCK[m]()}<figcaption><b>Figure ${++fig}.</b> ${CAP[m]}</figcaption></figure>`).join("");
    const shotFigs = ss => ss.map(s => `<figure class="mfig"><a href="${s.src}" target="_blank" rel="noopener" title="원본 크기로 보기">${shotImg(s)}</a><figcaption><b>Figure ${++fig}.</b> ${s.cap}</figcaption></figure>`).join("");
    const projectFigs = (p, from) => {
      const end = from === 0 ? 1 : undefined;
      return p.shots && p.shots.length ? shotFigs(p.shots.slice(from, end)) : figs(p.mocks.slice(from, end));
    };
    $("#proj").innerHTML = `<div class="phero"><div class="wrap">
      <div class="crumb"><a href="index.html#projects">← 프로젝트</a><span class="org">${p.org}</span></div>
      <span class="no">${p.no}</span><h1>${p.title}</h1><p class="sub">${p.sub}</p>
      <div class="pmeta"><div><small>PERIOD</small>${p.period}</div><div><small>ROLE</small>${p.role}</div></div>
      <div class="ptags">${p.tags.slice(0, 8).map(t => `<span class="chip">${t}</span>`).join("")}</div></div></div>
    <div class="wrap playout"><aside class="toc"><small>CONTENTS</small>${secs.map((s, k) => `<a href="#" data-s="s${k + 1}"><span>0${k + 1}</span>${s}</a>`).join("")}
      <div class="sep"></div><small>TECH</small><div class="chips">${p.tags.map(t => `<span class="chip">${t}</span>`).join("")}</div></aside>
    <article>
      <section class="blk" id="s1"><div class="bh"><span class="n">01</span><div><h2>핵심 요약</h2><small>한 줄 정의 · 핵심 가치</small></div></div>
        <p class="define">${p.define}</p><div class="vals">${p.values.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join("")}</div>
        ${projectFigs(p, 0)}</section>
      <section class="blk" id="s2"><div class="bh"><span class="n">02</span><div><h2>배경과 문제 정의</h2><small>추진 배경 · Pain Points</small></div></div>
        <div class="lbl">추진 배경</div><ul class="bul">${p.bg.map(b => `<li>${b}</li>`).join("")}</ul>
        <div class="lbl">AS-IS → TO-BE</div><table class="stack"><thead><tr><th>항목</th><th>AS-IS</th><th>TO-BE</th></tr></thead><tbody>${p.pains.map(r => `<tr><td><b>${r[0]}</b></td><td class="as">${r[1]}</td><td class="tb">${r[2]}</td></tr>`).join("")}</tbody></table></section>
      <section class="blk" id="s3"><div class="bh"><span class="n">03</span><div><h2>문제 해결 방안</h2><small>적용 지점 · 구현 방식</small></div></div>
        <div class="pts">${p.points.map(([t, x]) => `<div class="pt"><b>${t}</b><div>${x}</div></div>`).join("")}</div>
        ${projectFigs(p, 1)}</section>
      <section class="blk" id="s4"><div class="bh"><span class="n">04</span><div><h2>파이프라인</h2><small>처리 흐름 · 기술 스택</small></div></div>
        <div class="flow">${p.pipeline.map(s => `<span>${s}</span>`).join("<i>→</i>")}</div>
        <div class="lbl">기술 스택</div><div class="chips">${p.tags.map(t => `<span class="chip">${t}</span>`).join("")}</div></section>
      <section class="blk" id="s5"><div class="bh"><span class="n">05</span><div><h2>성과 측정</h2><small>정량 지표</small></div></div>
        <div class="kpis">${p.kpis.map(([v, l, d]) => `<div class="kpi"><b>${v}</b><div>${l}</div><span>${d}</span></div>`).join("")}</div>
        <p class="note">수치는 집계값·비율·소요 시간 기준입니다. 고객 원천 데이터·개인정보·회사 기밀 수치는 싣지 않았습니다.</p></section>
      <section class="blk" id="s6"><div class="bh"><span class="n">06</span><div><h2>기대 효과</h2><small>운영에서 달라진 점</small></div></div>
        <p class="impact">${p.impact}</p>
        <p class="note">그림은 실제 화면을 바탕으로 구조를 다시 그린 예시 화면 또는 가상 데이터로 재구성한 화면 설계 시안이며, 이름·수치는 가상 데이터입니다.</p>
        <div class="pnav"><a href="#${prev.id}"><small>← 이전 프로젝트</small><div>${prev.no} ${prev.title}</div></a><a href="#${next.id}"><small>다음 프로젝트 →</small><div>${next.no} ${next.title}</div></a></div></section>
    </article></div>`;
    document.querySelectorAll(".toc a[data-s]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); $("#" + a.dataset.s).scrollIntoView({ behavior: "smooth" }); }));
    scrollTo(0, 0);
  };
  addEventListener("hashchange", render); render();
}

reveal();
}
