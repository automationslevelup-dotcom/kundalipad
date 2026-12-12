/** Illustrative UI only. TODO: check layouts and contents against the real app. */
import type { ReactNode } from "react";

const Field = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-lg border border-maroon/15 px-3 py-2"><div className="text-[10px] opacity-70">{label}</div><div className="font-medium">{value}</div></div>
);
const Chip = ({ children }: { children: ReactNode }) => <span className="rounded-full bg-gold/25 px-2 py-1">{children}</span>;
const Rows = ({ rows }: { rows: [string, string][] }) => (
  <dl className="divide-y divide-maroon/10">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-3 py-2"><dt>{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}</dl>
);

/** North Indian style chart: square, both diagonals and the inner diamond. */
export function Chart({ className = "" }: { className?: string }) {
  const at: [number, number, string][] = [[100, 48, "1 Su"], [50, 22, "2"], [22, 52, "3 Mo"], [50, 102, "4"], [22, 152, "5"], [50, 180, "6 Ma"], [100, 156, "7"], [150, 180, "8 Ju"], [178, 152, "9"], [150, 102, "10 Sa"], [178, 52, "11"], [150, 22, "12 Ve"]];
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Sample North Indian style Kundali chart" className={`mx-auto w-full max-w-60 ${className}`}>
      <path d="M2 2H198V198H2Z M2 2L198 198 M198 2L2 198 M100 2L198 100L100 198L2 100Z" fill="none" stroke="#7a5714" strokeWidth="1.5" />
      {at.map(([x, y, t]) => <text key={t} x={x} y={y} textAnchor="middle" fontSize="11" fill="#3a1210">{t}</text>)}
    </svg>
  );
}

export const BirthForm = () => (
  <div className="grid grid-cols-2 gap-2">
    <Field label="Name" value="Demo Client A" /><Field label="Date of birth" value="01 Jan 1990" />
    <Field label="Time" value="06:00" /><Field label="Place" value="Jaipur" />
  </div>
);
export const Analysis = () => (
  <div className="grid grid-cols-2 items-center gap-3">
    <Chart />
    <Rows rows={[["Dasha", "Guru / Shani"], ["Dosha", "Sample dosha"], ["Yog", "Sample yog"]]} />
  </div>
);
export const Remedies = () => (
  <div className="space-y-3">
    <p className="font-semibold">Upay</p><div className="flex flex-wrap gap-2"><Chip>✓ Thursday daan</Chip><Chip>✓ Mantra jaap</Chip><Chip>+ Add upay</Chip></div>
    <p className="font-semibold">Ratna</p><div className="flex flex-wrap gap-2"><Chip>✓ Pukhraj</Chip><Chip>Moti</Chip><Chip>Panna</Chip></div>
  </div>
);
export const Prescription = () => (
  <div className="rounded-lg border border-maroon/20 p-4">
    <p className="font-display text-base">Prescription</p><p className="opacity-70">Demo Client A</p>
    <Rows rows={[["Upay", "Thursday daan"], ["Ratna", "Pukhraj"]]} />
    <div className="mt-3 flex gap-2"><span className="rounded-full bg-maroon px-3 py-1 text-cream">Print</span><span className="rounded-full border border-maroon px-3 py-1">Share PDF</span></div>
  </div>
);
export const History = () => <Rows rows={[["Demo Client A", "2 prescriptions"], ["Demo Client B (family)", "1 prescription"], ["Demo Client C", "1 prescription"]]} />;

/** `marks` are attached to their panel, so they stay aligned at every width. */
export const Dashboard = ({ marks = [] }: { marks?: ReactNode[] }) => (
  <div className="grid gap-5 sm:grid-cols-2">
    <div className="space-y-5">
      <div className="relative"><BirthForm />{marks[0]}</div>
      <div className="relative"><Rows rows={[["Dasha", "Guru / Shani"], ["Dosha", "Sample dosha"], ["Yog", "Sample yog"]]} />{marks[2]}</div>
    </div>
    <div className="relative self-start"><Chart />{marks[1]}</div>
    <div className="relative sm:col-span-2"><Remedies />{marks[3]}</div>
    <div className="flex justify-end sm:col-span-2"><span className="relative rounded-full bg-maroon px-4 py-2 text-cream">Print / Share PDF{marks[4]}</span></div>
  </div>
);

export const featureMocks: Record<string, ReactNode> = {
  "prescription-pad": <Prescription />,
  "kundali-chart": <Chart />,
  yog: <Rows rows={[["Sample yog 1", "Present"], ["Sample yog 2", "Present"]]} />,
  ashtakvarg: <div className="grid grid-cols-4 gap-1 text-center">{[28, 31, 25, 30, 27, 33, 24, 29, 26, 32, 25, 27].map((n, i) => <div key={i} className="rounded border border-maroon/15 p-2"><div className="opacity-60">H{i + 1}</div><b>{n}</b></div>)}</div>,
  dasha: <Rows rows={[["Guru", "2020 – 2036"], ["Shani", "2036 – 2055"], ["Budh", "2055 – 2072"]]} />,
  dosha: <Rows rows={[["Sample dosha 1", "Present"], ["Sample dosha 2", "Not present"]]} />,
  kp: <Rows rows={[["Cusp 1: star lord", "Ketu"], ["Cusp 1: sub lord", "Shukra"], ["Cusp 7: sub lord", "Budh"]]} />,
  "kundali-milan": <div className="grid grid-cols-2 gap-3"><div><Chart /><p className="text-center">Demo Client A</p></div><div><Chart /><p className="text-center">Demo Client B</p></div></div>,
  "client-records": <div className="space-y-3"><div className="flex gap-2"><Chip>career</Chip><Chip>follow-up</Chip></div><p>Note: Sample consultation note.</p><Rows rows={[["Family", "Demo Client B"], ["History", "2 prescriptions"]]} /></div>,
  "gemstone-catalog": <Rows rows={[["Pukhraj", "Yellow sapphire"], ["Moti", "Pearl"], ["Panna", "Emerald"], ["Manik", "Ruby"]]} />,
};
export const stepMocks = [<BirthForm key="1" />, <Analysis key="2" />, <Remedies key="3" />, <Prescription key="4" />, <History key="5" />];
