/* ═══════════════════════════════════════════
   밑줄 책방 — 공통 스크립트
   ═══════════════════════════════════════════ */

/* 문서가 준비된 뒤에 실행 */
document.addEventListener('DOMContentLoaded', function(){

  /* 좁은 화면에서 메뉴 접기 */
  var navbtn = document.getElementById('navbtn');
  var nav    = document.getElementById('nav');

  if(navbtn && nav){
    var narrow = window.matchMedia('(max-width:34rem)');

    var setNav = function(open){
      nav.classList.toggle('open', open);
      navbtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      navbtn.textContent = open ? '✕' : '☰';
      navbtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      navbtn.setAttribute('title',      open ? '메뉴 닫기' : '메뉴 열기');
    };

    navbtn.addEventListener('click', function(e){
      e.stopPropagation();
      setNav(!nav.classList.contains('open'));
    });

    /* 바깥을 누르거나 Esc 를 누르면 닫힘 */
    document.addEventListener('click', function(e){
      if(nav.classList.contains('open') && !nav.contains(e.target)) setNav(false);
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && nav.classList.contains('open')){
        setNav(false);
        navbtn.focus();
      }
    });

    /* 화면이 다시 넓어지면 원래대로 */
    narrow.addEventListener('change', function(){
      if(!narrow.matches) setNav(false);
    });

    setNav(false);
  }

  /* 스크롤하면 떠오르기 */
  var targets = document.querySelectorAll('.rise');
  if(!targets.length) return;

  if(!('IntersectionObserver' in window)){
    targets.forEach(function(el){ el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:.12});
  targets.forEach(function(el){ io.observe(el); });
});
