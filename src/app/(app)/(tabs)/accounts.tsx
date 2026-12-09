import { CrudList } from "@/components/crud/CrudList";
import { accountsModule } from "@/modules/account";

export default function AccountsScreen() {
  return <CrudList mod={accountsModule} />;
}
