import { CrudList } from "@/components/crud/CrudList";
import { transactionsModule } from "@/modules/transactions";

export default function TransactionsScreen() {
  return <CrudList mod={transactionsModule} />;
}
