"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

function PaymentFailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const code = searchParams.get("code") || "";
  const message = searchParams.get("message") || "결제가 취소되었습니다.";

  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center max-w-md">
        <div className="text-4xl mb-4">&#128542;</div>
        <p className="text-stone-800 font-bold text-xl mb-2">결제 실패</p>
        <p className="text-stone-500 mb-2">{message}</p>
        {code && (
          <p className="text-xs text-stone-400 mb-6">오류 코드: {code}</p>
        )}
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => router.push("/payment")}
            className="px-6 py-3 rounded-lg bg-violet-600 text-white font-bold"
          >
            다시 시도
          </button>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 rounded-lg border border-stone-300 text-stone-700 font-bold"
          >
            처음으로
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PaymentFailPage() {
  return (
    <main className="flex-1 flex flex-col">
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center">
            <p className="text-stone-400">로딩 중...</p>
          </div>
        }
      >
        <PaymentFailContent />
      </Suspense>
    </main>
  );
}
