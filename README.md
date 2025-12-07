## DOM 렌더링 및 자바스크립트 구조 설계

프론트 로직을 도메인별로 분리해 유지보수성을 높였다.

### ✔ 파일 구조

```
community/
├── css/
│   ├── auth.css
│   ├── common.css
│   ├── newAuth.css
│   ├── post.css
│   └── user.css
│
├── html/
│   ├── newPostDetail.html
│   ├── oldSignIn.html
│   ├── passwordUpdate.html
│   ├── postCreate.html
│   ├── postDetail.html
│   ├── postList.html
│   ├── postUpdate.html
│   ├── signIn.html
│   ├── signUp.html
│   └── userUpdate.html
│
└── js/
    ├── auth_signIn.js
    ├── common.js
    ├── newAuth_signIn.js
    ├── post_create.js
    ├── post_detail.js
    ├── post_list.js
    ├── post_update.js
    ├── user_join.js
    ├── user_passwordUpdate.js
    └── user_update.js

```

- CSS/JS를 **도메인 기준으로 분리**
- 상호 의존성을 최소화하도록 설계
- 페이지별로 필요한 JS 파일만 로드 → 성능·가독성 향상

---

## UI 개편 및 화면 구조 재설계

독서 커뮤니티 스타일로 UI 전면 개편을 진행하며:

### ✔ 반영된 주요 개선 사항

- 기존 레이아웃을 유지하되 UI만 개선
- 버튼, 인풋, 레이아웃 요소의 디자인 일관성 확보
- 공통 CSS와 페이지별 CSS 역할 분리
- HTML 요소의 id/class 체계를 재정비해 JS 접근 안정화

### ✔ 기술적 인사이트

- DOM 수정, 레이아웃 재렌더링, 이벤트 바인딩 시점 등
    
    **브라우저 렌더링 흐름**에 대한 이해가 필요함
    
- id/class의 무질서한 변경 → JS 오류 다발
    
    → 구조화된 DOM 설계 원칙 수립
    

### ✔ 어려웠던 점(기술적 관점)

- 불충분한 HTML/CSS 이해 → DOM 조작 시 지속적인 충돌
- 파일 구조 재정비 없이 작업 시 수정 비용 증가
    
    → 결과적으로 “프론트 구조화를 먼저 해야 효율적인 개발이 가능하다”는 원칙을 체득
