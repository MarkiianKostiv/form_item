import { useState } from "react";
import type { Item } from "@/interfaces/item.interface";

type UseItemInputArgs = {
  defaultItem?: string;
  defaultUnit?: string;
  defaultLaborUnitRate?: string;
};

export const useItemInput = ({
  defaultItem = "",
  defaultUnit = "",
  defaultLaborUnitRate = "",
}: UseItemInputArgs = {}) => {
  const [itemType, setItemType] = useState<string>(defaultItem);
  const [unit, setUnit] = useState<string>(defaultUnit);
  const [laborUnitRate, setLaborUnitRate] =
    useState<string>(defaultLaborUnitRate);
  const [errors, setErrors] = useState<{
    itemType?: string;
    unit?: string;
    laborUnitRate?: string;
  }>({});

  const validate = () => {
    const next: typeof errors = {};
    if (!itemType) next.itemType = "Please select an item";
    if (!unit) next.unit = "Please select a unit";
    if (!laborUnitRate) next.laborUnitRate = "Please enter labor rate";
    else if (isNaN(Number(laborUnitRate)) || Number(laborUnitRate) < 0)
      next.laborUnitRate = "Enter a valid non-negative number";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildItem = (): Item => {
    const id =
      typeof crypto !== "undefined" && (crypto as any).randomUUID
        ? (crypto as any).randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    return {
      id,
      item: itemType,
      unit,
      laborUnitRate: Number(laborUnitRate),
    };
  };

  const reset = () => {
    setItemType("");
    setUnit("");
    setLaborUnitRate("");
    setErrors({});
  };

  return {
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
  };
};
