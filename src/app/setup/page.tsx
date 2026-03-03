"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SupabaseStatus, ClaudeStatus } from "@/components/connection-status";
import {
  LayoutGrid,
  Palette,
  Image,
  BarChart3,
  Type,
  BookOpen,
  Bot,
  ExternalLink,
} from "lucide-react";

const resources = [
  {
    icon: LayoutGrid,
    title: "Components",
    description: "Browse the shadcn/ui gallery",
    href: "https://ui.shadcn.com/docs/components",
  },
  {
    icon: Palette,
    title: "Icons",
    description: "Browse 1,400+ Lucide icons",
    href: "https://lucide.dev/icons",
  },
  {
    icon: Image,
    title: "Photos",
    description: "Free stock photos on Unsplash",
    href: "https://unsplash.com",
  },
  {
    icon: Palette,
    title: "Themes",
    description: "Pre-made shadcn/ui color schemes",
    href: "https://ui.shadcn.com/themes",
  },
  {
    icon: BarChart3,
    title: "Charts",
    description: "shadcn/ui chart components",
    href: "https://ui.shadcn.com/docs/components/chart",
  },
  {
    icon: Type,
    title: "Fonts",
    description: "Browse Google Fonts",
    href: "https://fonts.google.com",
  },
  {
    icon: BookOpen,
    title: "Next.js Docs",
    description: "Framework documentation",
    href: "https://nextjs.org/docs",
  },
  {
    icon: BookOpen,
    title: "Tailwind Docs",
    description: "Styling documentation",
    href: "https://tailwindcss.com/docs",
  },
  {
    icon: BookOpen,
    title: "Supabase Docs",
    description: "Database documentation",
    href: "https://supabase.com/docs",
  },
];

export default function SetupPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">New Project Setup</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Follow the steps below to get your project connected and deployed.
        </p>
        <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Badge variant="outline" className="px-1.5 py-0.5 text-xs">👤</Badge>
            You do this
          </span>
          <span className="flex items-center gap-1.5">
            <Badge variant="outline" className="px-1.5 py-0.5 text-xs">🤖</Badge>
            Cursor does this
          </span>
        </div>
      </div>

      <div className="space-y-6">
        {/* Step 1 */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">👤</Badge>
              <CardTitle className="text-lg">Step 1: Create a New Repo from the Template</CardTitle>
            </div>
            <CardDescription>
              Create your project on GitHub using this starter template as a starting point.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="list-inside list-decimal space-y-2 text-sm text-muted-foreground">
              <li>
                Go to your{" "}
                <a href="https://github.com/damontribble/starter-template" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-4">
                  starter-template repo
                </a>{" "}
                on GitHub
              </li>
              <li>Click the green <strong>Use this template</strong> button &rarr; <strong>Create a new repository</strong></li>
              <li>Name your new project (e.g. <em>food-bank-tracker</em>)</li>
              <li>Clone the new repo and open it in Cursor</li>
            </ol>
          </CardContent>
        </Card>

        {/* Step 2 */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">🤖</Badge>
              <CardTitle className="text-lg">Step 2: Set Up Environment Variables</CardTitle>
            </div>
            <CardDescription>
              Tell Cursor to create your local environment file with your Supabase and Claude keys.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="rounded-md bg-muted px-4 py-3 text-sm italic text-muted-foreground">
              Example: &ldquo;Create a .env.local file with these values:&rdquo; then paste your three keys.
            </p>
            <div className="space-y-1.5 text-sm text-muted-foreground">
              <p>You need three values (same ones for every project):</p>
              <ul className="list-inside list-disc space-y-1 pl-2">
                <li><strong>NEXT_PUBLIC_SUPABASE_URL</strong> — your Supabase project URL</li>
                <li><strong>NEXT_PUBLIC_SUPABASE_ANON_KEY</strong> — your Supabase publishable key</li>
                <li><strong>ANTHROPIC_API_KEY</strong> — your Claude API key</li>
              </ul>
              <p className="text-xs">Find these in your <a href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-4">Supabase dashboard</a> and <a href="https://console.anthropic.com/" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-4">Anthropic console</a>.</p>
            </div>
          </CardContent>
        </Card>

        {/* Step 3 */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">👤</Badge>
              <CardTitle className="text-lg">Step 3: Deploy to Vercel</CardTitle>
            </div>
            <CardDescription>
              Create a Vercel project so your app is live on the web.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="list-inside list-decimal space-y-2 text-sm text-muted-foreground">
              <li>
                Go to{" "}
                <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-4">
                  vercel.com
                </a>{" "}
                &rarr; <strong>Add New</strong> &rarr; <strong>Project</strong>
              </li>
              <li>Import your new GitHub repo</li>
              <li>Add the <strong>same three environment variables</strong> from Step 2</li>
              <li>Click <strong>Deploy</strong></li>
            </ol>
          </CardContent>
        </Card>

        {/* Step 4 */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">🤖</Badge>
              <CardTitle className="text-lg">Step 4: Link Vercel &amp; Start Building</CardTitle>
            </div>
            <CardDescription>
              Tell Cursor your Vercel project name so it can deploy for you, then start building.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="rounded-md bg-muted px-4 py-3 text-sm italic text-muted-foreground">
              Example: &ldquo;Link this project to my Vercel project called food-bank-tracker. I&apos;m building an app to track volunteer shifts for a food bank. Volunteers have a name, email, and phone number. They sign up for shifts that have a date, time, and location.&rdquo;
            </p>
            <p className="text-sm text-muted-foreground">
              Cursor will link Vercel, build your pages, set up your database, and deploy — all from your descriptions. When you want to deploy, just say &ldquo;deploy.&rdquo;
            </p>
            <p className="text-sm text-muted-foreground">
              <strong>Tip:</strong> Want a different look? Tell Cursor &ldquo;use a warm color palette&rdquo; or browse{" "}
              <a href="https://ui.shadcn.com/themes" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-4">
                pre-made themes
              </a>{" "}
              and pick one.
            </p>
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Connection Status */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Connection Status</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <SupabaseStatus />
          <ClaudeStatus />
        </div>
      </div>

      <Separator />

      {/* Browse & Reference */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Browse &amp; Reference</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <a
              key={resource.title}
              href={resource.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Card className="transition-colors group-hover:bg-accent">
                <CardContent className="flex items-center gap-3 py-4">
                  <resource.icon className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{resource.title}</p>
                    <p className="text-xs text-muted-foreground">{resource.description}</p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>

      {/* Internal Pages */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Included Pages</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Link href="/setup/ai-demo">
            <Card className="transition-colors hover:bg-accent">
              <CardContent className="flex items-center gap-3 py-4">
                <Bot className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">AI Demo</p>
                  <p className="text-xs text-muted-foreground">Test your Claude connection</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/setup/components">
            <Card className="transition-colors hover:bg-accent">
              <CardContent className="flex items-center gap-3 py-4">
                <LayoutGrid className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Component Gallery</p>
                  <p className="text-xs text-muted-foreground">See all available components</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/setup/form-demo">
            <Card className="transition-colors hover:bg-accent">
              <CardContent className="flex items-center gap-3 py-4">
                <LayoutGrid className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Form Demo</p>
                  <p className="text-xs text-muted-foreground">Sample form with validation</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
