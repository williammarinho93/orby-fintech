import { createBrowserRouter } from 'react-router';
import { Login } from './screens/Login';
import { SignUp } from './screens/SignUp';
import { PasswordRecovery } from './screens/PasswordRecovery';
import { Onboarding } from './screens/Onboarding';
import { Dashboard } from './screens/Dashboard';
import { Planning } from './screens/Planning';
import { Simulator } from './screens/Simulator';
import { Insights } from './screens/Insights';
import { Actions } from './screens/Actions';
import { Cards } from './screens/Cards';
import { Transactions } from './screens/Transactions';
import { Profile } from './screens/Profile';
import { DesignSystem } from './screens/DesignSystem';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Login,
  },
  {
    path: '/signup',
    Component: SignUp,
  },
  {
    path: '/password-recovery',
    Component: PasswordRecovery,
  },
  {
    path: '/onboarding',
    Component: Onboarding,
  },
  {
    path: '/dashboard',
    Component: Dashboard,
  },
  {
    path: '/planning',
    Component: Planning,
  },
  {
    path: '/simulator',
    Component: Simulator,
  },
  {
    path: '/insights',
    Component: Insights,
  },
  {
    path: '/actions',
    Component: Actions,
  },
  {
    path: '/cards',
    Component: Cards,
  },
  {
    path: '/transactions',
    Component: Transactions,
  },
  {
    path: '/profile',
    Component: Profile,
  },
  {
    path: '/design-system',
    Component: DesignSystem,
  },
]);