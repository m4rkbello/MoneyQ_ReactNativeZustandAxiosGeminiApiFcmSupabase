// (tabs)/transactions.tsx
import { CrudList } from "@/components/crud/CrudList";
import { transactionsModule } from "@/modules/transactions";
export default function Screen() {
  return <CrudList mod={transactionsModule} />;
}
