import { resetDemo } from "../src/lib/demo-seed";

resetDemo().then(() => console.log("Demo data reset.")).catch((e) => { console.error(e.message); process.exit(1); });
