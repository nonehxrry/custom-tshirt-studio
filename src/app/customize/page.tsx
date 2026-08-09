import { Suspense } from "react";
import CustomizeClient from "./CustomizeClient";

export default function CustomizePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">Loading customization...</div>}>
      <CustomizeClient />
    </Suspense>
  );
}
