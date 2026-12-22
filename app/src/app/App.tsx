import { Routes, Route } from 'react-router'
import { useAuth } from '@/auth/useAuth'
import { AppLayout } from '@/app/AppLayout'
import { OnboardingPage } from '@/onboarding/Onboarding'
import { HomePage } from '@/dashboard/Home'
import { LogFoodPage } from '@/food/LogFood'
import { NutrientsPage } from '@/nutrients/Nutrients'
import { SupplementsPage } from '@/supplements/Supplements'
import { TrendsPage } from '@/trends/Trends'
import { ProfilePage } from '@/profile/Profile'
import { FoodDetailPage } from '@/food/FoodDetail'
import Login from "../auth/Login"
import NotFound from "./NotFound"

export default function App() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  // Not logged in — only allow login and public routes
  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  // If user has no name yet, send them to login to enter it
  if (!user.name) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  // Check if user needs onboarding
  const needsOnboarding = !user.onboarded;

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      {needsOnboarding ? (
        <Route path="*" element={<OnboardingPage />} />
      ) : (
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/log" element={<LogFoodPage />} />
          <Route path="/nutrients" element={<NutrientsPage />} />
          <Route path="/supplements" element={<SupplementsPage />} />
          <Route path="/trends" element={<TrendsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/food/:id" element={<FoodDetailPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      )}
    </Routes>
  )
}
