import AppTabs from '@/components/app-tabs';
import { useRealtime } from '@/hooks/useRealtime';
import { useAuth } from '@/stores/auth';

export default function TabsLayout() {
  useRealtime(useAuth((s) => s.session?.user.id));
  return <AppTabs />;
}
