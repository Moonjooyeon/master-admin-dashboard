# 🚀 Master Admin Engine & B2C Platform

본 프로젝트는 프론트엔드 UI/UX 구현 및 엔터프라이즈급 대시보드 상태 관리, 그리고 B2C 웹사이트의 모더니제이션 역량을 보여주기 위한 면접 과제 결과물입니다.

## 🛠 Tech Stack
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS (다크모드 대응 및 디자인 토큰화)
- **Database & ORM:** SQLite, Prisma ORM
- **Deployment:** Vercel

---

## 💻 Key Features & Implementations

### [01] MULTI-SITE DASHBOARD v1.6 (B2B 관리자)
- **복잡한 데이터 시각화:** 인프라 자원(CPU, 메모리, 네트워크) 및 활성 채널 상태를 한눈에 파악할 수 있는 대시보드 UI 구현
- **상태 관리:** React `useState`를 활용한 클라이언트 상태 관리 및 비동기 인프라 프로비저닝(배포 대기) UI 시뮬레이션
- **모던 UI/UX:** IBM Plex 폰트 적용 및 세밀한 컴포넌트 분리를 통한 유지보수성 향상

### [03] AGENT CONTROL TOWER v0.1 (AI 옵스)
- **실시간 로그 인터페이스:** 터미널 스타일의 UI와 자동 스크롤(Auto-scroll) 로직 구현
- **상호작용 로직:** 사용자 명령어 입력 시 인위적인 지연(Latency)을 통한 시스템 응답 시뮬레이션 및 작업 대기열(Task Queue) 상태 동기화 구현

### [04] TIME TESOL B2C RENEWAL (B2C 교육 플랫폼)
- **인터랙티브 리드 수집(Lead Gen):** 정적인 폼을 탈피하고, 다단계(Multi-step) 퀴즈 형태의 레벨 테스트를 통해 사용자의 이탈률을 낮추고 상담 전환율을 높이는 UX 설계
- **반응형 웹:** 모바일 환경을 고려한 깔끔한 Hero 섹션과 직관적인 CTA 배치

---

## 🏗 Architectural Notes (배포 환경 및 확장성 고려사항)

**1. 로컬 구동 편의성 (SQLite)**
본 과제는 평가자 분들께서 별도의 데이터베이스 인프라 세팅 없이 로컬 환경에서 즉시 구동 및 테스트해 보실 수 있도록 `SQLite`를 채택하여 구현하였습니다.

**2. Vercel 서버리스 환경에서의 영속성 (Persistence)**
현재 라이브 데모는 Vercel을 통해 배포되어 있습니다. Vercel의 Serverless Functions 특성상 파일 시스템이 읽기 전용(Read-only)으로 동작하므로, 라이브 환경에서는 SQLite 파일(`dev.db`)에 새로운 데이터를 Insert/Update 하는 폼 액션이 제한됩니다. (데이터 Read는 정상 작동합니다.)

**3. 프로덕션(상용) 환경 전환 전략**
실제 프로덕션 레벨로 고도화할 경우, 현재의 Prisma 아키텍처를 유지한 상태에서 어댑터만 **Vercel Postgres** 또는 **AWS RDS (PostgreSQL)** 로 교체하여 데이터의 영속성과 확장성을 완벽하게 확보할 수 있도록 설계되어 있습니다.

---

## ⚙️ Getting Started (로컬 실행 방법)

로컬 환경에서 완벽한 데이터베이스 쓰기/읽기 기능을 테스트하시려면 아래 명령어를 순서대로 실행해 주세요.

```bash
# 1. 의존성 패키지 설치
npm install

# 2. 로컬 SQLite 데이터베이스 세팅 및 스키마 푸시
npx prisma db push

# 3. (선택) Prisma Studio를 통한 초기 테스트 데이터 주입
npx prisma studio

# 4. 개발 서버 실행
npm run dev