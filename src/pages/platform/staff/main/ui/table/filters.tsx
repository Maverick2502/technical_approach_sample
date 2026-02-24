import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { initialFiltersStaff } from "../../models/constants";
import type { StaffFiltersI } from "../../models/types";

import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { X } from "lucide-react";

type FilterProps = {
  initialValues: StaffFiltersI;
  onSubmit: (values: StaffFiltersI) => void;
  onReset: () => void;
  hasFilters: boolean;
};

export const StaffFilters = ({ initialValues, onSubmit, onReset, hasFilters }: FilterProps) => {
  const { register, reset, watch } = useForm<StaffFiltersI>({ defaultValues: initialValues });
  const searchValue = watch("search");

  useEffect(() => {
    // const timer = setTimeout(() => onSubmit({ ...initialValues, search: searchValue }), 300);
    const timer = setTimeout(() => onSubmit({ search: searchValue }), 300);
    return () => clearTimeout(timer);
  }, [searchValue, onSubmit, initialValues]);

  return (
    <form className="flex flex-col gap-4 sm:flex-row sm:gap-4" onSubmit={e => e.preventDefault()}>
      <Input placeholder="Введите ФИО" {...register("search")} className="w-[250px]" />
      {hasFilters && (
        <Button
          icon={<X />}
          variant="ghost"
          onClick={() => {
            reset(initialFiltersStaff);
            onReset();
          }}
          className="flex-1 sm:flex-none"
        >
          Очистить
        </Button>
      )}
    </form>
  );
};
