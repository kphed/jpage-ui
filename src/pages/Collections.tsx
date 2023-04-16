import { lazy } from 'react';
import {
  Container,
  Box,
  Card,
  Table,
  Stack,
  Avatar,
  TableRow,
  TableBody,
  TableCell,
  Typography,
  TableContainer,
} from '@mui/material';
import Scrollbar from '../components/scrollbar';
import { TableHeadCustom } from '../components/table';

const collections = [
  {
    id: 'the-llamas',
    name: 'The Llamas',
    floorPrice: '0.01',
    topBid: '0.01',
  },
  {
    id: 'milady',
    name: 'Milady',
    floorPrice: '0.01',
    topBid: '0.01',
  },
  {
    id: 'nakamigos',
    name: 'Nakamigos',
    floorPrice: '0.01',
    topBid: '0.01',
  },
  {
    id: 'beanzofficial',
    name: 'Beanz',
    floorPrice: '0.01',
    topBid: '0.01',
  },
  {
    id: 'wrapped-cryptopunks',
    name: 'Wrapped CryptoPunks',
    floorPrice: '0.01',
    topBid: '0.01',
  },
];

const EcommerceBestSalesman = ({ title, subheader, tableData, tableLabels, ...other }: any) => (
  <Card {...other} sx={{ borderRadius: 0 }}>
    <TableContainer sx={{ overflow: 'unset' }}>
      <Scrollbar>
        <Table>
          <TableHeadCustom headLabel={tableLabels} />
          <TableBody>
            {tableData.map((row: any) => (
              <EcommerceBestSalesmanRow key={row.id} row={row} />
            ))}
          </TableBody>
        </Table>
      </Scrollbar>
    </TableContainer>
  </Card>
);

const EcommerceBestSalesmanRow = ({ row }: any) => (
  <TableRow>
    <TableCell>
      <Stack direction="row" alignItems="center">
        <Avatar alt={row.name} src={`/assets/images/collections/${row.id}.png`} />
        <Box sx={{ ml: 2 }}>
          <Typography variant="subtitle2"> {row.name} </Typography>
        </Box>
      </Stack>
    </TableCell>
    <TableCell>{row.floorPrice} ETH</TableCell>
    <TableCell>{row.topBid} ETH</TableCell>
  </TableRow>
);

const Collection = () => (
  <Container maxWidth="lg">
    <EcommerceBestSalesman
      title="Best Salesman"
      tableData={collections}
      tableLabels={[
        { id: 'name', label: 'Name', minWidth: '300px' },
        { id: 'floor-price', label: 'Floor Price', minWidth: '150px' },
        { id: 'top-bid', label: 'Top Bid', minWidth: '150px' },
      ]}
    />
  </Container>
);

export default Collection;
