import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { PlansModal } from "@/components/DiagnosticAndPortalModals";
import { PLANS } from "@/data/platform-data";

describe("Aulas da Ana: planos clicáveis", () => {
  it("opens every plan card as a clickable control that reports the chosen plan", () => {
    const onSelectPlan = vi.fn();
    render(<PlansModal open onOpenChange={() => {}} onSelectPlan={onSelectPlan} />);

    PLANS.forEach((plan) => {
      const card = screen.getByRole("button", { name: new RegExp(plan.name, "i") });
      expect(card).toBeEnabled();
      fireEvent.click(card);
      expect(onSelectPlan).toHaveBeenLastCalledWith(expect.objectContaining({ id: plan.id }));
    });

    expect(onSelectPlan).toHaveBeenCalledTimes(PLANS.length);
  });
});
