import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.34.0";


// 🎲 가중치 랜덤 선택 함수
function weightedPick(weights: number[]) {
  const total = weights.reduce((a, b) => a + b, 0);
  const random = Math.random() * total;
  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i];
    if (random <= acc) return i;
  }
  return weights.length - 1;
}

// ✅ 함수 실행
serve(async (req) => {
    console.log("📥 요청 메서드:", req.method);
  console.log("📥 요청 헤더:", [...req.headers.entries()]);
  
  const corsHeaders = {
     "Access-Control-Allow-Origin": "https://www.simjunseo.store",
     "Vary": "Origin", // 캐싱 문제 방지
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Content-Type": "application/json",
  };
  const authHeader = req.headers.get("authorization");
const apiKey = req.headers.get("apikey");
console.log("📌 Auth header:", authHeader);
console.log("📌 API key:", apiKey);


  // ✅ CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method Not Allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
   console.log("📌 Incoming headers:", Object.fromEntries(req.headers.entries()));

    // ✅ body JSON 파싱
    const { id } = await req.json();
    const rouletteId = Number(id);
    if (Number.isNaN(rouletteId)) {
      return new Response(JSON.stringify({ error: "invalid id" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // ✅ Supabase 클라이언트
    const supabase = createClient(
      Deno.env.get("URL")!,
      Deno.env.get("SERVICE_ROLE_KEY")!
    );
console.log("📌 URL:", Deno.env.get("URL"));
console.log("📌 SERVICE_ROLE_KEY exists:", !!Deno.env.get("SERVICE_ROLE_KEY"));

    // 1) Roulette 확인
    const { data: roulette, error: rouletteError } = await supabase
      .from("Roulette")
      .select("id")
      .eq("id", rouletteId)
      .single();

    if (rouletteError || !roulette) {
      return new Response(JSON.stringify({ error: "roulette not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 2) Segment 목록 불러오기
    const { data: segments, error: segError } = await supabase
      .from("Segment")
      .select("id, label, weight")
      .eq("rouletteId", rouletteId)
      .order("id", { ascending: true });

    if (segError) throw segError;
    if (!segments || segments.length === 0) {
      return new Response(JSON.stringify({ error: "segments empty" }), {
        status: 422,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 3) Weighted random pick
    const weights = segments.map((s) => s.weight ?? 1);
    const index = weightedPick(weights);
    const segment = segments[index];

    // 4) Result 저장
    const { data: saved, error: insertError } = await supabase
      .from("Result")
      .insert([
        {
          rouletteId,
          segmentId: segment.id,
          index,
          label: segment.label,
        },
      ])
      .select("id, rouletteId, index, label, createdAt")
      .single();

    if (insertError) throw insertError;

    // 5) 응답
    const payload = {
      resultId: saved.id,
      rouletteId: saved.rouletteId,
      index: saved.index,
      label: saved.label,
      segment,
      createdAt: saved.createdAt,
    };

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e: any) {
    console.error("Edge Function error:", e);
    return new Response(JSON.stringify({ error: "server error", detail: e.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
