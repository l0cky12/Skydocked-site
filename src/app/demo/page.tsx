import { Demo } from "@/components/demo";
import { Sky } from "@/components/sky";
export const metadata = {
  alternates: { canonical: "/demo" },
  title: "Try an AI bot demo in your browser",
  description: "Explore prewritten conversations with sample bots. No account required.",
};
export default function DemoPage() {
  return (
    <>
      <Sky title="Try a bot" />
      <Demo />
    </>
  );
}
