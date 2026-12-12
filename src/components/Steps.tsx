import { steps } from "@/content/site";
import { MockScreen } from "./MockScreen";
import { stepMocks } from "./mocks";
import { Reveal } from "./Reveal";

export function Steps() {
  return (
    <ol className="space-y-12">
      {steps.map((s, i) => (
        <li key={s.title}>
          <Reveal className="grid items-center gap-6 md:grid-cols-2">
            <div className={i % 2 ? "md:order-2" : ""}>
              <p className="font-display text-4xl text-bronze">{i + 1}</p>
              <h3 className="mt-2 text-2xl">{s.title}</h3>
              <p className="mt-2 opacity-85">{s.body}</p>
            </div>
            <MockScreen title={s.title} className="mx-auto w-full max-w-md">{stepMocks[i]}</MockScreen>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
