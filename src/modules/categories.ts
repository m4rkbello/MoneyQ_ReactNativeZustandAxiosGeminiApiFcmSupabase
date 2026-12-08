import { useCategories } from "@/stores";
import type { Category, CategoryInput } from "@/types/database";
import { cap } from "@/utils/format";
import { defineModule, opts } from "../modules/helper";

export const categoriesModule = defineModule<Category, CategoryInput>({
  table: "categories",
  title: "Categories",
  singular: "Category",
  useStore: useCategories,
  search: "server",
  searchPlaceholder: "Search categories",
  fields: [
    { key: "name", label: "Name", type: "text", required: true },
    {
      key: "kind",
      label: "Kind",
      type: "select",
      options: opts("income", "expense"),
      default: "expense",
      required: true,
    },
  ],
  rowTitle: (r) => r.name,
  rowSubtitle: (r) => cap(r.kind),
});
