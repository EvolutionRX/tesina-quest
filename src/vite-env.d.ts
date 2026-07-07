/// <reference types="vite/client" />

interface TesinaDiagnostics {
  screen: string;
  levelId: number | null;
  xp: number;
  completed: number;
  terms: number;
}

interface Window {
  __TESINA_DIAGNOSTICS__?: TesinaDiagnostics;
}
