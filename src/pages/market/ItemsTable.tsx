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
import ItemsTableRow from './ItemsTableRow';

const TABLE_HEAD = [
  { id: 'id', label: 'Token ID', align: 'left' },
  { id: 'collection', label: 'Collection', align: 'left' },
  { id: 'price', label: 'Price', align: 'left' },
];

const ItemsTable = ({
  listingPrices,
  attributes,
}: {
  listingPrices: { [key: number]: `${number}` };
  attributes: {
    [key: number]: { trait_type: string; value: string }[];
  };
}) => {
  const tableData = Object.keys(listingPrices).map((id: any) => {
    const price = listingPrices[id];

    return {
      id,
      price,
      attributes: attributes[id],
    };
  });
  const { page, order, orderBy, rowsPerPage, selected, onSort } = useTable();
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
                onSelectAllRows={() => {}}
              />

              <TableBody>
                {tableData.map((row: any) => (
                  <ItemsTableRow key={row.id} id={row.id} attributes={row.attributes} price={row.price} />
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

export default memo(ItemsTable);
