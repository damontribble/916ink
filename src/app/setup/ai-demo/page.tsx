"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { ChatInterface } from "@/components/chat-interface";

export default function AIDemoPage() {
  const [connected, setConnected] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/ai-status")
      .then((res) => res.json())
      .then((data) => setConnected(data.connected))
      .catch(() => setConnected(false));
  }, []);

  if (connected === null) {
    return (
      <div className="flex h-[60vh] items-center justify-center gap-3 text-muted-foreground">
        <Spinner /> Checking AI connection...
      </div>
    );
  }

  if (!connected) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Demo</h1>
          <p className="mt-2 text-muted-foreground">
            Test your Claude connection by sending a message.
          </p>
        </div>
        <Card className="border-destructive">
          <CardContent className="flex items-center gap-4 py-6">
            <AlertCircle className="h-8 w-8 text-destructive" />
            <div>
              <p className="font-medium">Claude is not connected</p>
              <p className="text-sm text-muted-foreground">
                To enable AI features, add your{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 text-xs">ANTHROPIC_API_KEY</code>{" "}
                to the{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 text-xs">.env.local</code>{" "}
                file.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Demo</h1>
        <p className="mt-2 text-muted-foreground">
          Test your Claude connection by sending a message. Responses stream in real time.
        </p>
      </div>
      <ChatInterface />
    </div>
  );
}
