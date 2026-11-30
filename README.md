# 공부·생산성 허브 (Plan)

개인용 공부 계획표, 구글 서비스 바로가기 허브, 아이젠하워 매트릭스를 통합한 정적 웹앱입니다. (GitHub Pages + Cloudflare Workers + D1)

- 기존 구현은 `/legacy` 폴더에 보관되어 있습니다.
- 접속 토큰 및 개인 설정은 코드에 저장하지 않으며, 브라우저 `localStorage`에만 보관됩니다.
- 검색 엔진 색인 방지를 위해 `noindex,nofollow`가 적용되어 있습니다.

## Antigravity ↔ Claude 번갈아 쓸 때 주의사항

1. 작업 시작 전 `git pull origin main`으로 최신 상태 맞추기
2. 수정 후 캐시 버스터(`?v=YYYYMMDD-NN`) 올리기 — `index.html`의 `main.css`와 `app.js` 쪽 둘 다 올려야 자동 업데이트 배너도 정상 감지됨
3. Windows PowerShell 인코딩 주의: 한글 파일 저장 시 UTF-8 유지 (`MOJIBAKE_FILES=0` 확인)
