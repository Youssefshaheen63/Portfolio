import { Analytics } from "@vercel/analytics/next";
import Device from "@/components/Device";
import Screen from "@/components/Screen";

export default function Home() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-[#212529]">
      <Device>
        <Screen />
      </Device>
      <Analytics />
    </main>
  );
}
