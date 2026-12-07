import { Outlet } from "@tanstack/react-router";

import { DosenStateContext, useDosenFeatureState } from "./state";

import "./dosen-layout.css";

export function DosenLayout() {
  const state = useDosenFeatureState();

  return (
    <DosenStateContext value={state}>
      <div className="dosen-redesign-layout">
        <Outlet />
      </div>
    </DosenStateContext>
  );
}
