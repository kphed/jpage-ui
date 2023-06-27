import { memo } from 'react';
import { Card, Table, TableBody, Container, TableContainer } from '@mui/material';
import Scrollbar from '../../components/scrollbar';
import {
  useTable,
  emptyRows,
  TableNoData,
  TableEmptyRows,
  TableHeadCustom,
} from '../../components/table';
import UserTableRow from '../../components/table/UserTableRow';

const TABLE_HEAD = [
  { id: 'id', label: 'Token ID', align: 'left' },
  { id: 'collection', label: 'Collection', align: 'left' },
  { id: 'price', label: 'Price', align: 'left' },
  { id: 'status', label: 'Status', align: 'left' },
  { id: '' },
];

const ItemsList = ({
  listingPrices,
  attributes,
}: {
  listingPrices: { [key: number]: `${number}` };
  attributes: {
    [key: number]: { trait_type: string; value: string }[];
  };
}) => {
  const tableData = Object.keys(attributes).map((id: any) => {
    const price = listingPrices[id];

    return {
      id,
      collection: 'J.Page Rumas',
      price,
      attributes: attributes[id],
      status: price ? 'listed' : 'unlisted',
    };
  });
  const { page, order, orderBy, rowsPerPage, selected, onSelectRow, onSelectAllRows, onSort } =
    useTable();
  const rowHeight = 72;

  return (
    <Container maxWidth={false} style={{ padding: '12px' }}>
      <Card>
        <TableContainer sx={{ position: 'relative' }}>
          <Scrollbar>
            <Table size="medium" sx={{ minWidth: 800 }}>
              <TableHeadCustom
                order={order}
                orderBy={orderBy}
                headLabel={TABLE_HEAD}
                rowCount={tableData.length}
                numSelected={selected.length}
                onSort={onSort}
                onSelectAllRows={(checked) =>
                  onSelectAllRows(
                    checked,
                    tableData.map((row: any) => row.id)
                  )
                }
              />

              <TableBody>
                {tableData.map((row: any) => (
                  <UserTableRow
                    key={row.id}
                    row={row}
                    selected={selected.includes(row.id)}
                    onSelectRow={() => onSelectRow(row.id)}
                  />
                ))}

                <TableEmptyRows
                  height={rowHeight}
                  emptyRows={emptyRows(page, rowsPerPage, tableData.length)}
                />

                <TableNoData isNotFound={!tableData.length} />
              </TableBody>
            </Table>
          </Scrollbar>
        </TableContainer>
      </Card>
    </Container>
  );
};

export default memo(ItemsList);
