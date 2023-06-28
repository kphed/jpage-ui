import { memo } from 'react';
import { useSelector } from 'react-redux';
import { Card, Table, TableBody, Container, TableContainer } from '@mui/material';
import { batchActions } from '../../redux/slices/profile';
import Scrollbar from '../../components/scrollbar';
import {
  useTable,
  emptyRows,
  TableNoData,
  TableEmptyRows,
  TableHeadCustom,
} from '../../components/table';
import ListRow from './table-rows/ListRow';
import EditRow from './table-rows/EditRow';
import CancelRow from './table-rows/CancelRow';

const TABLE_HEAD = [
  { id: 'id', label: 'Token ID', align: 'left' },
  { id: 'collection', label: 'Collection', align: 'left' },
  { id: 'price', label: 'Price', align: 'left' },
  { id: 'status', label: 'Status', align: 'left' },
  { id: '' },
];

const getRow = (action: string, status: string, props: any) => {
  switch (status) {
    case 'unlisted':
      return <ListRow {...props} />;
    case 'listed':
      if (action === batchActions.CANCEL) {
        return <CancelRow {...props} />;
      }

      return <EditRow {...props} />;
    default:
      return null;
  }
};

const ItemsTable = ({
  listingPrices,
  attributes,
}: {
  listingPrices: { [key: number]: `${number}` };
  attributes: {
    [key: number]: { trait_type: string; value: string }[];
  };
}) => {
  const { batchAction } = useSelector((state: any) => state.profile);
  const tableData = Object.keys(attributes).map((id: any) => {
    const price = listingPrices[id];

    return {
      id,
      price,
      attributes: attributes[id],
      status: price ? 'listed' : 'unlisted',
    };
  });
  const { page, order, orderBy, rowsPerPage, selected, onSelectAllRows, onSort } = useTable();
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
                onSelectAllRows={(checked: boolean) =>
                  onSelectAllRows(
                    checked,
                    tableData.map((row: any) => row.id)
                  )
                }
              />

              <TableBody>
                {tableData.map((row: any) => {
                  return getRow(batchAction, row.status, {
                    key: row.id,
                    ...row,
                  });
                })}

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
