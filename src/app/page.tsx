import { resumeData } from "@/lib/resume-data";

export default function HomePage() {
  return (
    <main>
      <h1>{resumeData.name}</h1>
      <p>Portfolio rebuild in progress.</p>
    </main>
  );
}
