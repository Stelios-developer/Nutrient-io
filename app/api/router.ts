import { authRouter } from "./auth/auth-router";
import { foodRouter } from "./food/food-router";
import { mealRouter } from "./meals/meal-router";
import { supplementRouter } from "./supplements/supplement-router";
import { dashboardRouter } from "./dashboard/dashboard-router";
import { insightsRouter } from "./insights/insights-router";
import { onboardingRouter } from "./onboarding/onboarding-router";
import { createRouter, publicQuery } from "./core/middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  food: foodRouter,
  meal: mealRouter,
  supplement: supplementRouter,
  dashboard: dashboardRouter,
  insights: insightsRouter,
  onboarding: onboardingRouter,
});

export type AppRouter = typeof appRouter;
