"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

function PaymentSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"confirming" | "success" | "error">(
    "confirming"
  );
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const paymentKey = searchParams.get("paymentKey");
    const orderId = searchParams.get("orderId");
    const amount = searchParams.get("amount");

    if (!paymentKey || !orderId || !amount) {
      setStatus("error");
      setErrorMsg("결제 정보가 올바르지 않습니다.");
      return;
    }

    // 서버에서 결제 승인
    fetch(`${API_URL}/api/v1/payment/confirm`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        payment_key: paymentKey,
        order_id: orderId,
        amount: Number(amount),
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("결제 승인 실패");
        return res.json();
      })
      .then((data) => {
        setStatus("success");
        // 결제 완료된 사주 요청을 저장
        sessionStorage.setItem(
          "paid_saju_request",
          JSON.stringify(data.saju_request)
        );
      })
      .catch((err) => {
        setStatus("error");
        setErrorMsg(err.message);
      });
  }, [searchParams]);

  if (status === "confirming") {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">&#9203;</div>
          <p className="text-stone-600">결제 확인 중...</p>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">&#10060;</div>
          <p className="text-red-600 font-bold mb-2">결제 실패</p>
          <p className="text-stone-500 mb-6">{errorMsg}</p>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 rounded-lg bg-violet-600 text-white font-bold"
          >
            처음으로
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-4">&#10004;&#65039;</div>
        <p className="text-green-600 font-bold text-xl mb-2">결제 완료</p>
        <p className="text-stone-500 mb-6">
          사주 분석을 시작합니다.
        </p>
        <button
          onClick={() => router.push("/result")}
          className="px-6 py-3 rounded-lg bg-violet-600 text-white font-bold"
        >
          분석 결과 보기
        </button>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <main className="flex-1 flex flex-col">
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center">
            <p className="text-stone-400">로딩 중...</p>
          </div>
        }
      >
        <PaymentSuccessContent />
      </Suspense>
    </main>
  );
}
