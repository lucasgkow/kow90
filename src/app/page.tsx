import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="flex flex-1 flex-col gap-6 p-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">KOW 90</h1>
          <p className="text-muted-foreground">Welcome{user?.email ? `, ${user.email}` : ""}.</p>
        </div>
        <form action="/auth/signout" method="post">
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      </header>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          ["Vision (V/TO)", "Core values, focus, and the 10-year target."],
          ["Rocks", "Quarterly priorities for the company and each seat."],
          ["Scorecard", "Weekly leading-indicator metrics."],
          ["Meetings (L10)", "Run timed Level 10 meetings with realtime collaboration."],
          ["Issues & To-Dos", "Identify, discuss, solve. Track 7-day actions."],
          ["Accountability Chart", "Seats, roles, and who's accountable."],
        ].map(([title, desc]) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{desc}</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">Coming soon.</CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
