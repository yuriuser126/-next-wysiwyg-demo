// 기본 홈 페이지: 에디터 데모로 이동할 수 있는 링크만 제공.
export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
      <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-bold text-gray-900">WYSIWYG Demo</h1>
        <p className="text-sm text-gray-600">
          React Hook Form + Zod + React Quill을 사용한 App Router 예제입니다.
        </p>
        <a
          href="/editor"
          className="inline-flex items-center justify-center rounded bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          에디터로 이동
        </a>
      </div>
    </main>
  );
}
