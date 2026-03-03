"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Card, CardContent } from "@/components/ui/card";
import { Database, Bot } from "lucide-react";

type Status = "checking" | "connected" | "error";

export function SupabaseStatus() {
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    async function check() {
      try {
        const { error } = await supabase.from("_dummy_check").select("*").limit(1);
        if (error && error.code === "PGRST116") {
          setStatus("connected");
        } else if (error && error.message?.includes("Invalid API key")) {
          setStatus("error");
        } else {
          setStatus("connected");
        }
      } catch {
        setStatus("error");
      }
    }
    check();
  }, []);

  return (
    <Card className={status === "error" ? "border-destructive" : status === "connected" ? "border-green-500" : ""}>
      <CardContent className="flex items-center gap-3 py-4">
        <Database className="h-5 w-5 text-muted-foreground" />
        <div>
          <p className="text-sm font-medium">Supabase</p>
          <p className="text-xs text-muted-foreground">
            {status === "checking" && "Checking connection..."}
            {status === "connected" && "🟢 Connected — your database is reachable"}
            {status === "error" && "🔴 Not connected — check your .env.local file"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export function ClaudeStatus() {
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    async function check() {
      try {
        const res = await fetch("/api/ai-status");
        const data = await res.json();
        setStatus(data.connected ? "connected" : "error");
      } catch {
        setStatus("error");
      }
    }
    check();
  }, []);

  return (
    <Card className={status === "error" ? "border-destructive" : status === "connected" ? "border-green-500" : ""}>
      <CardContent className="flex items-center gap-3 py-4">
        <Bot className="h-5 w-5 text-muted-foreground" />
        <div>
          <p className="text-sm font-medium">Claude AI</p>
          <p className="text-xs text-muted-foreground">
            {status === "checking" && "Checking connection..."}
            {status === "connected" && "🟢 Connected — AI features are ready"}
            {status === "error" && "🔴 Not connected — add your ANTHROPIC_API_KEY to .env.local"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
