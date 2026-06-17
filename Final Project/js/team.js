document.addEventListener("DOMContentLoaded", () => {

  const teams = [
    { name: "서울 SK", img: "assets/sk.png", desc: "빠른 속공과 공격 농구" },
    { name: "대구 한국가스공사", img: "assets/kgg.png", desc: "강한 피지컬과 리바운드" },
    { name: "안양 정관장", img: "assets/jkg.png", desc: "조직적인 수비 농구" },
    { name: "창원 LG", img: "assets/lg.png", desc: "균형 잡힌 전술 운영" },
    { name: "울산 현대모비스", img: "assets/modern.png", desc: "안정적인 경기 운영" },
    { name: "원주 DB", img: "assets/db.png", desc: "변칙적인 플레이 스타일" },
    { name: "고양 소노", img: "assets/sono.png", desc: "젊고 빠른 템포 농구" },
    { name: "서울 삼성", img: "assets/samsung.png", desc: "전통적인 수비 중심" },
    { name: "수원 KT", img: "assets/kt.png", desc: "빠른 트랜지션 농구" },
    { name: "부산 KCC", img: "assets/kcc.png", desc: "공격 중심 스타일" }
  ];

  const grid = document.getElementById("teamGrid");

  teams.forEach(team => {
    grid.innerHTML += `
      <div class="col-6 col-md-4 col-lg-2 text-center">
        <div class="team-card">
          
          <div class="team-img-wrapper">
            <img src="${team.img}" class="team-logo">
            
            <div class="team-hover">
              ${team.desc}
            </div>

          </div>

          <div class="team-name">${team.name}</div>

        </div>
      </div>
    `;
  });

});