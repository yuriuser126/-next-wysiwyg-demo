"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import WysiwygEditor from "../../shared/components/WysiwygEditor";

// 클라이언트 전용 페이지로 둔 이유:
// - React Hook Form 상태 관리가 브라우저 상호작용에 의존
// - WYSIWYG 에디터가 DOM API를 사용하므로 서버 컴포넌트와 분리 필요

// 폼 스키마: 제목과 내용 길이를 엄격히 검증
const editorSchema = z.object({
  title: z.string().min(2, { message: "제목은 최소 2자 이상 입력하세요." }),
  content: z
    .string()
    .min(10, { message: "내용은 최소 10자 이상 입력하세요." }),
});

type EditorForm = z.infer<typeof editorSchema>;

export default function EditorPage() {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EditorForm>({
    resolver: zodResolver(editorSchema),
    defaultValues: { title: "", content: "" },
    mode: "onChange", // 즉각적인 피드백 제공
  });

  // preview에서 즉시 갱신될 현재 content
  const contentValue = watch("content");

  // 제출 처리: 지금은 데모이므로 콘솔 출력만 한다.
  // 서버 연동을 붙일 위치:
  // - 백엔드 엔드포인트를 환경변수(e.g. NEXT_PUBLIC_API_BASE_URL)로 주입
  // - 아래 fetch 예시를 활성화해 API로 전송
  const onSubmit = async (data: EditorForm) => {
    console.log("저장된 값:", data);

    // TODO: 서버에 저장하려면 주석을 해제하고 URL을 실제 값으로 교체하세요.
    // if (process.env.NEXT_PUBLIC_API_BASE_URL) {
    //   await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/posts`, {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(data),
    //   });
    // }
  };

  // 폼 전체 레이아웃을 메모이징해 불필요한 재계산을 방지
  const renderForm = useMemo(
    () => (
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 rounded-lg bg-white p-6 shadow"
      >
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            제목
          </label>
          <input
            type="text"
            placeholder="예: 새로운 에디터 데모"
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            {...register("title")}
          />
          {errors.title ? (
            <p className="text-sm text-red-600">{errors.title.message}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          {/* 에디터는 별도 컴포넌트로 분리하여 재사용성과 유지보수성을 확보 */}
          <WysiwygEditor
            label="내용"
            value={contentValue}
            // RHF에 값을 전달하며 검증을 트리거
            onChange={(val) => setValue("content", val, { shouldValidate: true })}
          />
          {errors.content ? (
            <p className="text-sm text-red-600">{errors.content.message}</p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "저장 중..." : "저장"}
        </button>
      </form>
    ),
    [contentValue, errors.content, errors.title, handleSubmit, isSubmitting, setValue]
  );

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto flex max-w-4xl flex-col gap-6 p-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">WYSIWYG 에디터 데모</h1>
          <p className="text-sm text-gray-600">
            React Hook Form + Zod로 검증하고, React Quill을 동적으로 로드하여 SSR 이슈를 피합니다.
          </p>
        </header>

        {renderForm}

        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold text-gray-900">미리보기</h2>
          <div className="prose max-w-none min-h-[200px] rounded border border-dashed border-gray-200 bg-gray-50 p-4">
            {/* 데모 특성상 HTML을 그대로 렌더링 (신뢰된 입력 가정) */}
            <div dangerouslySetInnerHTML={{ __html: contentValue || "<p>내용을 입력하세요.</p>" }} />
          </div>
        </section>
      </div>
    </main>
  );
}
