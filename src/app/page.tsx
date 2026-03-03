export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-bold tracking-tight">Your app starts here</h1>
      <p className="mt-4 max-w-md text-lg text-muted-foreground">
        Tell Cursor what to build and it will replace this page with your app.
      </p>
      <p className="mt-8 text-sm text-muted-foreground">
        Visit{" "}
        <a href="/setup" className="font-medium text-foreground underline underline-offset-4">
          /setup
        </a>{" "}
        for setup instructions, connection status, and reference materials.
      </p>
    </div>
  );
}
