# next-wysiwyg-demo (Next.js App Router)

> 실무용 리치텍스트 글쓰기 베이스: App Router + RHF + Zod + React Quill

![Next.js](https://img.shields.io/badge/Next.js-14.2.6-black?logo=next.js)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white)
![RHF](https://img.shields.io/badge/React_Hook_Form-%5E7.52.1-EC5990)
![Zod](https://img.shields.io/badge/Zod-%5E3.23.8-3068B7)
![React_Quill](https://img.shields.io/badge/React_Quill-%5E2.0.0-00B2A9)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-%5E3.4.1-06B6D4?logo=tailwindcss&logoColor=white)

React Hook Form + Zod + React Quill로 만든 간단한 WYSIWYG 데모입니다. 문의/게시판 글쓰기, 블로그 포스팅, 관리자 노트 입력 등에서 바로 활용할 수 있는 최소 구성입니다.

## 사용 기술과 선택 이유
- **Next.js App Router**: 라우팅과 클라이언트 컴포넌트 선언이 명확해 SSR/CSR 분리가 용이.
- **React Quill (Quill 기반 WYSIWYG)**: 기본 툴바/스타일이 즉시 제공돼 빠른 데모에 적합. Tiptap 등 대안보다 초기 설정이 간단.
- **Dynamic import (`ssr: false`)**: Quill이 DOM에 의존하므로 서버 렌더링 시 오류를 피하기 위해 클라이언트에서만 로드.
- **React Hook Form + Zod**: 타입 안전한 스키마 검증(title 2자 이상, content 10자 이상)과 최소 리렌더 폼 상태 관리.
- **Tailwind CSS**: 빠른 스타일링, React Quill 기본 테마 보정.

## 주요 기능
- 제목/내용 폼 검증 후 콘솔 출력(데모 목적).
- WYSIWYG 에디터 값(HTML)을 상태에 저장하고 미리보기(`dangerouslySetInnerHTML`)로 즉시 렌더.
- 에디터 UI를 공통 컴포넌트로 분리해 재사용 가능.

## 파일 구조
```
/app
  /layout.tsx          # 전역 레이아웃, globals.css 로드
  /page.tsx            # 홈: /editor 링크 제공
  /globals.css         # Tailwind base 및 Quill 보정 스타일
  /editor/page.tsx     # 에디터 페이지(RHF+Zod, preview 포함)
/shared/components
  /WysiwygEditor.tsx   # React Quill 래퍼, dynamic import로 SSR 회피
package.json           # 스크립트 및 의존성
tsconfig.json, next-env.d.ts
postcss.config.js, tailwind.config.ts
/app/page.tsx          # 홈 링크 페이지
/README.md             # 이 문서
```

## 실행 환경 및 주요 버전
- Node: (로컬 설치 버전에 맞춰 사용, 예: 18.x 이상 권장)
- Next.js: 14.2.6
- React: 18.3.1
- React Hook Form: ^7.52.1
- Zod: ^3.23.8
- React Quill: ^2.0.0
- Tailwind CSS: ^3.4.1 (+ @tailwindcss/typography)

## 설치 및 실행
```bash
npm install
npm run dev
```
- 브라우저에서 `/editor`로 이동.

## 리포 클론 & 푸시 가이드
> 원격: `git@github.com:yuriuser126/-next-wysiwyg-demo.git` (현재 비어 있음)
```bash
# 클론
git clone git@github.com:yuriuser126/-next-wysiwyg-demo.git
cd -next-wysiwyg-demo

# 작업물 복사 후
git add .
git commit -m "chore: add next-wysiwyg-demo base"
git push origin main   # 브랜치 이름은 원격 기본 브랜치에 맞게 조정
```

## 서버 연동 포인트(백엔드 URL 넣는 위치)
- `app/editor/page.tsx`의 `onSubmit` 함수: 현재는 콘솔 출력만 수행.
  - 환경변수 예: `NEXT_PUBLIC_API_BASE_URL=https://api.example.com`
  - 사용 예:
    ```ts
    // onSubmit 내부
    await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    ```
- 필요 시 `fetch` 대신 axios 등 클라이언트 라이브러리로 교체 가능.

## 코드 포인트
- `WysiwygEditor`: `dynamic(() => import("react-quill"), { ssr: false })`로 클라이언트 전용 로드, `value/onChange`로 제어 컴포넌트 패턴 유지.
- `app/editor/page.tsx`: `use client`로 클라이언트 컴포넌트 지정, RHF+Zod로 검증, `setValue("content", val, { shouldValidate: true })`로 에디터 변경을 폼 상태에 반영, 미리보기는 `dangerouslySetInnerHTML`.
- 스타일: Tailwind 유틸리티와 `@tailwindcss/typography`, Quill 툴바/컨테이너 보정(`globals.css`).

## 활용 예시
- 문의/게시판 글쓰기, 블로그/뉴스 포스팅, 관리자용 공지 작성, CMS의 리치 텍스트 필드 등 HTML 저장형 편집기가 필요한 곳.

## 기타
- 더 강화하려면: 서버 저장 API 연동, 이미지 업로드, XSS 방어(신뢰되지 않은 입력을 sanitize) 등을 추가할 수 있습니다.
- 대외비 요구사항은 별도 문서/환경 변수로 관리하고, 본 리포는 기능 학습/적용 예제 용도로 유지합니다.