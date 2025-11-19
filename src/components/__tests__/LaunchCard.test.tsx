import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

type Props = React.PropsWithChildren<Record<string, unknown>>;

vi.mock("next/link", () => ({
  default: ({ href, children }: Props) => <a href={href as string}>{children}</a>,
}));

vi.mock("@/components/ui/card", () => ({
  Card: ({ children, ...props }: Props) => <div {...props}>{children}</div>,
  CardHeader: ({ children, ...props }: Props) => <div {...props}>{children}</div>,
  CardTitle: ({ children, ...props }: Props) => <h2 {...props}>{children}</h2>,
  CardContent: ({ children, ...props }: Props) => <div {...props}>{children}</div>,
}));

import { LaunchCard } from "../ui/LaunchCard";

describe("LaunchCard", () => {
  it("renders mission name and rocket name", () => {
    render(
      <LaunchCard
        id="1"
        mission_name="FalconSat"
        launch_date_utc="2006-03-24T22:30:00.000Z"
        launch_success={false}
        rocket_name="Falcon 1"
        mission_patch_small={null}
      />
    );

    expect(screen.getByText("FalconSat")).toBeInTheDocument();
    expect(screen.getByText(/Falcon 1/)).toBeInTheDocument();
  });

  it("shows correct status label for successful launch", () => {
    render(
      <LaunchCard
        id="2"
        mission_name="DemoMission"
        launch_date_utc="2010-06-04T18:45:00.000Z"
        launch_success={true}
        rocket_name="Falcon 9"
        mission_patch_small={null}
      />
    );

   expect(screen.getByText("Sucesso")).toBeInTheDocument();

  });
});
