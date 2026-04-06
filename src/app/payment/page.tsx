"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

interface Product {
  id: string;
  name: string;
  amount: number;
  description: string;
}

export default function PaymentPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // 사주 입력 데이터가 없으면 홈으로 리다이렉트
    if (!sessionStorage.getItem("saju_request")) {
      router.push("/");
      return;
    }

    // 상품 목록 로드
    fetch(`${API_URL}/api/v1/payment/products`)
      .then((res) => res.json())
      .then(setProducts)
      .catch(() => {});
  }, [router]);

  async function handlePayment() {
    if (!selected) return;

    setLoading(true);
    const sajuRequest = JSON.parse(
      sessionStorage.getItem("saju_request") || "{}"
    );

    try {
      // 주문 생성
      const orderRes = await fetch(`${API_URL}/api/v1/payment/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_id: selected,
          saju_request: sajuRequest,
        }),
      });
      const order = await orderRes.json();

      // 토스 결제 SDK 호출
      // @ts-expect-error: TossPayments loaded from script
      const tossPayments = TossPayments(order.client_key);
      const payment = tossPayments.payment({ customerKey: "ANONYMOUS" });

      await payment.requestPayment({
        method: "CARD",
        amount: { currency: "KRW", value: order.amount },
        orderId: order.order_id,
        orderName: order.order_name,
        successUrl: `${window.location.origin}/payment/success`,
        failUrl: `${window.location.origin}/payment/fail`,
      });
    } catch {
      alert("결제를 시작할 수 없습니다.");
      setLoading(false);
    }
  }

  return (
    <main className="flex-1 flex flex-col">
      {/* 토스페이먼츠 SDK */}
      <script src="https://js.tosspayments.com/v2/standard" />

      <header className="bg-white border-b border-stone-200 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="text-sm text-violet-600"
          >
            &larr; 뒤로
          </button>
          <h1 className="text-lg font-bold">결제</h1>
          <div className="w-12" />
        </div>
      </header>

      <section className="flex-1 max-w-2xl mx-auto w-full px-6 py-8">
        <h2 className="text-xl font-bold mb-6">분석 상품 선택</h2>

        <div className="space-y-3 mb-8">
          {products.map((p) => (
            <label
              key={p.id}
              className={`block p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                selected === p.id
                  ? "border-violet-600 bg-violet-50"
                  : "border-stone-200 bg-white hover:border-stone-300"
              }`}
            >
              <input
                type="radio"
                name="product"
                value={p.id}
                checked={selected === p.id}
                onChange={() => setSelected(p.id)}
                className="hidden"
              />
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-stone-900">{p.name}</div>
                  <div className="text-sm text-stone-500 mt-1">
                    {p.description}
                  </div>
                </div>
                <div className="text-lg font-bold text-violet-600">
                  {p.amount.toLocaleString()}원
                </div>
              </div>
            </label>
          ))}
        </div>

        <button
          onClick={handlePayment}
          disabled={!selected || loading}
          className="w-full py-4 rounded-xl bg-violet-600 text-white font-bold text-lg hover:bg-violet-700 disabled:bg-stone-300 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "처리 중..." : "결제하기"}
        </button>
      </section>
    </main>
  );
}
