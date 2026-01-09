"use client";
import { Item } from "@/interfaces/item.interface";
import { ItemInput } from "./item-input";
import { ItemList } from "./item-list";

type ItemFormProps = {
  items: Item[];
  onItemAdd: (item: Item) => void;
  onItemDelete?: (id: string) => void;
  onItemUpdate?: (item: Item) => void;
};
export const ItemForm: React.FC<ItemFormProps> = ({
  items,
  onItemAdd,
  onItemDelete,
  onItemUpdate,
}) => {
  return (
    <div>
      <ItemInput onItemAdd={onItemAdd} />
      <ItemList
        items={items}
        onItemDelete={onItemDelete}
        onItemUpdate={onItemUpdate}
      />
    </div>
  );
};
