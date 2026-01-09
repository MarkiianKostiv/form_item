"use client";
import { Item as ItemInterFace } from "@/interfaces/item.interface";
import { Item } from "../item";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type ItemListProps = {
  items: ItemInterFace[];
  onItemDelete?: (id: ItemInterFace["id"]) => void;
  onItemUpdate?: (item: ItemInterFace) => void;
};
export const ItemList = ({
  items,
  onItemDelete,
  onItemUpdate,
}: ItemListProps) => {
  if (!items || items.length === 0) {
    return (
      <div className='py-4 text-sm text-muted-foreground'>
        No items added yet
      </div>
    );
  }

  return (
    <div className='mt-6 rounded-md border border-gray-200 overflow-x-auto'>
      <Table className='w-full table-fixed'>
        <TableHeader className='bg-gray-100 text-gray-500'>
          <TableRow>
            <TableHead className='w-[38%]'>Item</TableHead>
            <TableHead className='w-[18%]'>Unit</TableHead>
            <TableHead className='w-[44%]'>Labor unit price</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {items.map((item) => (
            <Item
              key={item.id}
              item={item.item}
              id={item.id}
              laborUnitRate={item.laborUnitRate}
              unit={item.unit}
              onDelete={() => onItemDelete?.(item.id)}
              onUpdate={(next) => onItemUpdate?.(next)}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
