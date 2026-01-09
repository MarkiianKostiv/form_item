"use client";

import { Item } from "@/interfaces/item.interface";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { UnitsMock, ItemTypesMock } from "@/mock/item";
import { Input } from "@/components/ui/input";
import { useItemInput } from "../useItemInput";

type ItemInputProps = {
  onItemAdd: (item: Item) => void;
};

export const ItemInput = ({ onItemAdd }: ItemInputProps) => {
  const {
    itemType,
    setItemType,
    unit,
    setUnit,
    laborUnitRate,
    setLaborUnitRate,
    errors,
    validate,
    buildItem,
    reset,
  } = useItemInput();

  const handleAdd = () => {
    if (!validate()) return;
    const next = buildItem();
    onItemAdd(next);
    reset();
  };

  return (
    <div className='grid gap-2'>
      <div className='grid gap-2 items-end grid-cols-[288fr_123fr_200fr_152fr]'>
        <div>
          <label className='block text-sm font-medium mb-1'>Select Item</label>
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
          {errors.itemType && (
            <p className='text-xs text-red-600 mt-1'>{errors.itemType}</p>
          )}
        </div>

        <div>
          <label className='block text-sm font-medium mb-1'>Unit</label>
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
          {errors.unit && (
            <p className='text-xs text-red-600 mt-1'>{errors.unit}</p>
          )}
        </div>

        <div>
          <label className='block text-sm font-medium mb-1'>
            Enter Labor Unit Rate
          </label>

          <div className='relative'>
            <span className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground'>
              $
            </span>

            <Input
              type='number'
              inputMode='decimal'
              className='pl-8'
              value={laborUnitRate}
              onChange={(e) => setLaborUnitRate(e.target.value)}
              placeholder='0'
            />
          </div>

          {errors.laborUnitRate && (
            <p className='text-xs text-red-600 mt-1'>{errors.laborUnitRate}</p>
          )}
        </div>

        <div>
          <Button
            className=' py-2 px-4 bg-[#11B56D] w-full'
            onClick={handleAdd}
          >
            Add item
          </Button>
        </div>
      </div>
    </div>
  );
};
