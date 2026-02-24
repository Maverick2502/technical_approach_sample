import { Fragment, useEffect } from "react";

import { useLazyGetStaffQuery } from "../../api/staffApi";
import { initialFiltersStaff } from "../../models/constants";

import { columns } from "./columns";
import { StaffFilters } from "./filters";

import { ROUTES } from "@shared/constants/routes";
import { useUrlSearchParams } from "@shared/hooks";
import { filterActiveParams } from "@shared/lib/filterActiveParams";
import { Button } from "@shared/ui/button";
import { CustomPagination } from "@shared/ui/components/customPagination/customPagination";
import { CustomTable } from "@shared/ui/components/customTable/customTable";
import { DataTableSkeleton } from "@shared/ui/components/customTable/skeleton";
import { ConfirmNavLink } from "@shared/ui/components/navigationConfirmDialog/navigationConfirmDialog";
import { getCoreRowModel, getFilteredRowModel, useReactTable } from "@tanstack/react-table";
import { CirclePlus } from "lucide-react";

export const Table = () => {
  const { searchParams, smartUpdateSearchParams, clearSearchParams, hasSearchParams } =
    useUrlSearchParams(initialFiltersStaff);
  const [getData, { data, isFetching }] = useLazyGetStaffQuery();
  const currentPage = searchParams.page || 1;
  const totalPages = data?.total_pages || 0;

  useEffect(() => {
    getData(filterActiveParams(searchParams, initialFiltersStaff));
  }, [searchParams, getData]);

  const table = useReactTable({
    data: data?.payload ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    pageCount: totalPages,
    state: {
      pagination: {
        pageSize: 10,
        pageIndex: currentPage - 1,
      },
    },
    manualPagination: true,
    onPaginationChange: updater => {
      if (typeof updater === "function") {
        const newState = updater({ pageIndex: currentPage - 1, pageSize: 10 });
        smartUpdateSearchParams({
          ...searchParams,
          page: newState.pageIndex + 1,
        });
      }
    },
  });

  return (
    <Fragment>
      <div className="flex items-center justify-between">
        <StaffFilters
          initialValues={searchParams}
          onSubmit={smartUpdateSearchParams}
          onReset={clearSearchParams}
          hasFilters={hasSearchParams}
        />
        <div>
          <ConfirmNavLink to={ROUTES.staffCreate} navigateToText="страницу создания" underlineText={false}>
            <Button icon={<CirclePlus />}>Добавить</Button>
          </ConfirmNavLink>
        </div>
      </div>

      {isFetching ? <DataTableSkeleton columnCount={5} /> : <CustomTable table={table} />}
      {totalPages > 1 && <CustomPagination table={table} currentPage={currentPage} totalPages={totalPages} />}
    </Fragment>
  );
};
