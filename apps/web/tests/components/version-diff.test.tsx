import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { VersionDiffViewer } from "@/components/prompts/version-diff";
import { I18nProvider } from "@/components/providers/i18n-provider";
import { esMessages } from "@/lib/i18n/messages/es";

describe("VersionDiffViewer", () => {
  it("renders added and removed lines", () => {
    render(
      <I18nProvider locale="es" messages={esMessages}>
        <VersionDiffViewer previous={"alpha\nbeta"} current={"alpha\ngamma"} />
      </I18nProvider>
    );

    expect(screen.getByText("Tipo")).toBeInTheDocument();
    expect(screen.getByText("Contenido")).toBeInTheDocument();
    expect(screen.getByText("removed")).toBeInTheDocument();
    expect(screen.getByText("added")).toBeInTheDocument();
    expect(screen.getByText("beta")).toBeInTheDocument();
    expect(screen.getByText("gamma")).toBeInTheDocument();
  });
});
