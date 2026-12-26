import {
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import {
  createColumnHelper,
  createPaginatedRowModel,
  rowPaginationFeature,
  rowSelectionFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { arrayFromLength } from "@yanglee2421/utils";
import React from "react";

const makeData = (length: number): Row[] => {
  return arrayFromLength(length).map((_) => {
    return {
      id: _,
    };
  });
};

interface Row {
  id: number;
}

const features = tableFeatures({
  rowSelectionFeature,
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});
const helper = createColumnHelper<typeof features, Row>();
const columns = helper.columns([
  helper.display({
    id: "selection",
    header: ({ table }) => {
      return (
        <Checkbox
          checked={table.getIsAllRowsSelected()}
          indeterminate={table.getIsSomeRowsSelected()}
          onChange={table.getToggleAllRowsSelectedHandler()}
        />
      );
    },
    cell: ({ row }) => {
      return (
        <Checkbox
          checked={row.getIsSelected()}
          disabled={!row.getCanSelect()}
          indeterminate={row.getIsSomeSelected()}
          onChange={row.getToggleSelectedHandler({
            // selectChildren: false
          })}
        />
      );
    },
    footer: ({ table }) => {
      return (
        <Checkbox
          checked={table.getIsAllRowsSelected()}
          indeterminate={table.getIsSomeRowsSelected()}
          onChange={table.getToggleAllRowsSelectedHandler()}
        />
      );
    },
  }),
  helper.accessor("id", {}),
]);

export const Component = () => {
  const [data] = React.useState(() => makeData(100));

  const table = useTable({
    features,
    columns,
    data,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 20,
      },
    },
    state: {},
  });

  return (
    <>
      <Card>
        <CardHeader title="CRUD" />
        <CardContent></CardContent>
        <TableContainer>
          <Table>
            <TableHead>
              {table.getHeaderGroups().map((hg) => {
                return (
                  <TableRow key={hg.id}>
                    {hg.headers.map((h) => {
                      return (
                        <TableCell
                          key={h.id}
                          padding={
                            h.column.id === "selection" ? "checkbox" : "normal"
                          }
                        >
                          {h.isPlaceholder ? null : (
                            <table.FlexRender header={h} />
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
            </TableHead>
            <TableBody>
              {table.getRowModel().rows.map((r) => {
                return (
                  <TableRow key={r.id}>
                    {r.getAllCells().map((c) => {
                      return (
                        <TableCell
                          key={c.id}
                          padding={
                            c.column.id === "selection" ? "checkbox" : "normal"
                          }
                        >
                          <table.FlexRender cell={c} />
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
            </TableBody>
            <TableFooter>
              {table.getFooterGroups().map((fg) => {
                return (
                  <TableRow key={fg.id}>
                    {fg.headers.map((f) => {
                      return (
                        <TableCell
                          key={f.id}
                          padding={
                            f.column.id === "selection" ? "checkbox" : "normal"
                          }
                        >
                          {f.isPlaceholder ? null : (
                            <table.FlexRender footer={f} />
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
            </TableFooter>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={table.getRowCount()}
          page={table.state.pagination.pageIndex}
          onPageChange={(_, page) => {
            table.setPageIndex(page);
          }}
          rowsPerPageOptions={[10, 20, 50]}
          rowsPerPage={table.state.pagination.pageSize}
          onRowsPerPageChange={(_) => {
            table.setPageSize(Number(_.target.value));
          }}
        />
      </Card>
    </>
  );
};
