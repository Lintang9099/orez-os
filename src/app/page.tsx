import DashboardLayout from "@/components/layout/dashboard-layout";

export default function Home() {
  return (
    <DashboardLayout>
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-white">
          Good Evening 👋
        </h1>

        <p className="text-zinc-400">
          Welcome back to Orez OS.
        </p>
      </div>
    </DashboardLayout>
  );
}