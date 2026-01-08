import { create } from "zustand";

interface FormStore {}

export const useFormStore = create<FormStore>((set) => ({}));
