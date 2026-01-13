"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import "react-quill/dist/quill.snow.css";

type WysiwygEditorProps = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
};

// ReactQuill는 브라우저 전용 DOM API에 의존하므로
// Next.js의 서버 렌더링 단계에서 불러오면 에러가 난다.
// dynamic + ssr:false로 클라이언트에서만 로드되도록 분리한다.
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

export function WysiwygEditor({ value, onChange, label }: WysiwygEditorProps) {
  // 툴바 설정을 useMemo로 고정하여 리렌더 시 동일한 참조를 유지한다.
  const modules = useMemo(
    () => ({
      toolbar: [
        [{ header: [1, 2, 3, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["link", "blockquote", "code-block"],
        ["clean"],
      ],
    }),
    []
  );

  return (
    <div className="space-y-2">
      {/* 라벨은 외부에서 전달받아 재사용성을 유지 */}
      {label ? (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      ) : null}
      {/* ReactQuill는 내부적으로 controlled value를 요구 */}
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        className="bg-white"
      />
    </div>
  );
}

export default WysiwygEditor;
