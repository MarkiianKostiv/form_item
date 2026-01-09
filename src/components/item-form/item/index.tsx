"use client";

import { useState, useMemo } from "react";
import { Item as ItemInterface } from "@/interfaces/item.interface";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { Check, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UnitsMock, ItemTypesMock } from "@/mock/item";

type ItemProps = ItemInterface & {
  onDelete?: () => void;
  onUpdate?: (item: ItemInterface) => void;
};

export const Item: React.FC<ItemProps> = ({
  id,
  item: initialItem,
  unit: initialUnit,
  laborUnitRate: initialLaborUnitRate,
  onDelete,
  onUpdate,
}) => {
  const [itemType, setItemType] = useState<string>(initialItem);
  const [unit, setUnit] = useState<string>(initialUnit);
  const [laborUnitRate, setLaborUnitRate] = useState<string>(
    String(initialLaborUnitRate ?? "")
  );

  const changed = useMemo(
    () =>
      itemType !== initialItem ||
      unit !== initialUnit ||
      String(initialLaborUnitRate) !== String(laborUnitRate),
    [
      itemType,
      unit,
      laborUnitRate,
      initialItem,
      initialUnit,
      initialLaborUnitRate,
    ]
  );

  const handleSave = () => {
    if (!onUpdate) return;
    const next: ItemInterface = {
      id,
      item: itemType,
      unit,
      laborUnitRate: Number(laborUnitRate) || 0,
    };
    onUpdate(next);
  };

  return (
    <TableRow>
      <TableCell className='font-medium w-[38%]'>
        <Select
          value={itemType}
          onValueChange={(v) => setItemType(v)}
        >
          <SelectTrigger className='w-full'>
            <SelectValue placeholder='Select' />
          </SelectTrigger>
          <SelectContent>
            {ItemTypesMock.map((t) => (
              <SelectItem
                key={t}
                value={t}
              >
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </TableCell>

      <TableCell className='w-[18%]'>
        <Select
          value={unit}
          onValueChange={(v) => setUnit(v)}
        >
          <SelectTrigger className='w-full'>
            <SelectValue placeholder='Select' />
          </SelectTrigger>
          <SelectContent>
            {UnitsMock.map((u) => (
              <SelectItem
                key={u}
                value={u}
              >
                {u}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </TableCell>

      <TableCell className='flex items-center gap-2 w-full'>
        <div className='w-[70%] relative'>
          <span className='absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none'>
            $
          </span>
          <Input
            type='number'
            inputMode='decimal'
            className='pl-8 w-full'
            value={laborUnitRate}
            onChange={(e) => setLaborUnitRate(e.target.value)}
          />
        </div>

        <div className='flex gap-1 ml-auto'>
          <Button
            variant='ghost'
            size='sm'
            onClick={handleSave}
            disabled={!changed}
          >
            <Check className='w-4 h-4 text-green-600' />
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant='ghost'
                size='sm'
                disabled={!onDelete}
              >
                <X className='w-4 h-4 text-red-600' />
              </Button>
            </AlertDialogTrigger>

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Delete item <strong>{initialItem}</strong>
                </AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to remove this item? This action cannot
                  be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className='bg-red-600'
                  onClick={onDelete}
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </TableCell>
    </TableRow>
  );
};
