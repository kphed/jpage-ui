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

const _dummyData = [...Array(24)].map((_, index) => ({
  id: index,
  collection: 'J.Page Rumas',
  price: '0.069',
  imageUrl: '/assets/mint/unrevealed.png',
  status: 'Status',
}));

const TABLE_HEAD = [
  { id: 'id', label: 'Token ID', align: 'left' },
  { id: 'collection', label: 'Collection', align: 'left' },
  { id: 'price', label: 'Price', align: 'left' },
  { id: 'status', label: 'Status', align: 'left' },
  { id: '' },
];

const ItemsList = ({ attributes, listingPrices }: any) => {
  const tableData = attributes
    ? Object.keys(attributes).map((id) => {
        const price = listingPrices[id];

        return {
          id,
          collection: 'J.Page Rumas',
          price,
          attributes: attributes[id],
          status: price ? 'listed' : 'unlisted',
        };
      })
    : _dummyData;
  const { page, order, orderBy, rowsPerPage, selected, onSelectRow, onSelectAllRows, onSort } =
    useTable();
  const denseHeight = 72;

  return (
    <Container maxWidth={false} style={{ padding: '12px' }}>
      <Card>
        <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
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
                {tableData
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row: any) => (
                    <UserTableRow
                      key={row.id}
                      row={row}
                      selected={selected.includes(row.id)}
                      onSelectRow={() => onSelectRow(row.id)}
                    />
                  ))}

                <TableEmptyRows
                  height={denseHeight}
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
