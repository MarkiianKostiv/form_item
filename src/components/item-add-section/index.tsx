"use client";

import { useItemStore } from "@/stores/form.store";
import { ItemForm } from "../item-form";

export const ItemAddSection = () => {
  const { items, addItem, removeItemById, updateItem } = useItemStore();
  return (
    <>
      <ItemForm
        items={items}
        onItemAdd={addItem}
        onItemDelete={removeItemById}
        onItemUpdate={updateItem}
      />
    </>
  );
};
