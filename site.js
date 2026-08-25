/* ═══════════════════════════════════════════
   밑줄 책방 — 공통 스크립트
   head 안에서 defer 없이 불러야 합니다.
   (저장된 테마를 그리기 전에 적용해야 화면이 번쩍이지 않습니다)
   ═══════════════════════════════════════════ */

/* 1. 저장해둔 선택을 먼저 적용 */
try{
  var saved = localStorage.getItem('underline-theme');
  if(saved === 'dark' || saved === 'light'){
    document.documentElement.setAttribute('data-theme', saved);
  }
}catch(e){}

/* 2. 나머지는 문서가 준비된 뒤에 */
document.addEventListener('DOMContentLoaded', function(){

  /* 불 끄고 켜기 */
  var root = document.documentElement;
  var btn  = document.getElementById('theme');

  if(btn){
    var mq = window.matchMedia('(prefers-color-scheme: dark)');

    var isDark = function(){
      var set = root.getAttribute('data-theme');
      return set ? set === 'dark' : mq.matches;
    };
    var paint = function(){
      var dark = isDark();
      btn.textContent = dark ? '☀️' : '🌙';
      btn.setAttribute('aria-label', dark ? '불 켜기' : '불 끄기');
      btn.setAttribute('title',      dark ? '불 켜기' : '불 끄기');
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    };

    btn.addEventListener('click', function(){
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try{ localStorage.setItem('underline-theme', next); }catch(e){}
      paint();
    });

    /* 아직 직접 고르지 않았다면 시스템 설정 변화를 따라감 */
    mq.addEventListener('change', function(){
      if(!root.getAttribute('data-theme')) paint();
    });

    paint();
  }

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
