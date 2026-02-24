import { useState } from "react";

import { Button } from "@shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@shared/ui/dropdown-menu";
import { ScrollArea } from "@shared/ui/scroll-area";
import { Separator } from "@shared/ui/separator";
import { type Table as TableInstance } from "@tanstack/react-table";
import { Settings2 } from "lucide-react";

interface Props {
  table: TableInstance<any>;
}

export const ToggleTableColumns = ({ table }: Props) => {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" icon={<Settings2 />}>
          Колонки
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" onCloseAutoFocus={e => e.preventDefault()}>
        <ScrollArea className="h-80 w-56">
          <DropdownMenuCheckboxItem
            checked={table.getIsAllColumnsVisible()}
            onSelect={e => e.preventDefault()}
            onCheckedChange={table.getToggleAllColumnsVisibilityHandler()}
          >
            {table.getIsAllColumnsVisible() ? "Скрыть" : "Показать"} категорий
          </DropdownMenuCheckboxItem>
          <Separator />
          {table.getAllLeafColumns().map(column => {
            return (
              <DropdownMenuCheckboxItem
                key={column.id}
                checked={column.getIsVisible()}
                onSelect={e => e.preventDefault()}
                onCheckedChange={value => column.toggleVisibility(!!value)}
              >
                {column.columnDef.header as any}
              </DropdownMenuCheckboxItem>
            );
          })}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
