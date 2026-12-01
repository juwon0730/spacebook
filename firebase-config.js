// 스페이스 북 · Firebase 연결 정보
// 이 값들은 웹 앱에 원래 공개되는 정보예요. 기록은 Firestore 보안 규칙이 지켜줘요.
// 접속 주소를 보고 설정을 골라요.
//  - juwon0730.github.io  → 실제 서비스(운영) 창고
//  - 그 밖의 모든 주소     → 테스트 공간(개발) 창고  (실수로 다른 곳에서 열려도 실제 기록에는 닿지 않아요)
(function () {
  var PROD = {
    apiKey: "AIzaSyDsKGb9LWEsRFC9iSm2qvu_Zo-xBM31WCE",
    authDomain: "spacebook-78fe1.firebaseapp.com",
    projectId: "spacebook-78fe1",
    storageBucket: "spacebook-78fe1.firebasestorage.app",
    messagingSenderId: "744434972159",
    appId: "1:744434972159:web:bf35d807c990ef681e63ca"
  };
  var DEV = {
    apiKey: "AIzaSyBe5KK3Xc9rgIRQFbWtyt6ea8IQDTYNuSE",
    authDomain: "spacebook-dev-9548e.firebaseapp.com",
    projectId: "spacebook-dev-9548e",
    storageBucket: "spacebook-dev-9548e.firebasestorage.app",
    messagingSenderId: "592239633199",
    appId: "1:592239633199:web:cdb8ef7daf6bceb74537da"
  };
  var isProd = location.hostname === 'juwon0730.github.io';
  window.SB_ENV = isProd ? 'prod' : 'dev';
  window.FIREBASE_CONFIG = isProd ? PROD : DEV;

  // 테스트 공간에서만 왼쪽 아래에 작은 '테스트 공간' 표시 (실제 서비스 화면에는 나오지 않아요)
  if (!isProd) {
    document.addEventListener('DOMContentLoaded', function () {
      var t = document.createElement('div');
      t.textContent = '테스트 공간';
      t.setAttribute('aria-hidden', 'true');
      t.style.cssText = 'position:fixed;left:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:2147483647;' +
        'padding:2px 8px;border-radius:999px;background:#E5484D;color:#fff;font:600 11px/1.6 sans-serif;' +
        'opacity:.85;pointer-events:none';
      document.body.appendChild(t);
    });
  }
})();
