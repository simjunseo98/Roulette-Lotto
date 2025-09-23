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

serve(async (req) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "https://www.simjunseo.store",
    "Vary": "Origin",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Content-Type": "application/json",
  };

  // ✅ Preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method Not Allowed" }), {
        status: 405,
        headers: corsHeaders,
      });
    }

    // ✅ body JSON 파싱 (여기서만!)
    const { id } = await req.json();
    console.log("📥 받은 body:", { id });

    const rouletteId = Number(id);
    if (Number.isNaN(rouletteId)) {
      return new Response(JSON.stringify({ error: "invalid id" }), {
        status: 400,
        headers: corsHeaders,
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
        headers: corsHeaders,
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
        headers: corsHeaders,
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
      .select("id, rouletteId, segmentId, index, label, createdAt")
      .single();
console.log("✅ Insert result:", saved);
console.error("❌ Insert error:", insertError);
    if (insertError) throw insertError;
console.error("insertError", insertError);
    // 5) 응답
    const payload: DrawResponse = {
      resultId: saved.id,
      rouletteId: saved.rouletteId,
      segmentId: segment.id,
      index: saved.index,
      label: saved.label,
      segment,
      createdAt: saved.createdAt,
    };

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: corsHeaders,
    });
  } catch (e: any) {
    console.error("❌ Edge Function error:", e);
    return new Response(JSON.stringify({ error: "server error", detail: e.message }), {
      status: 500,
      headers: corsHeaders,
    });
  }
});
