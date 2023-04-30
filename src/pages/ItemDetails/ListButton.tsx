import { usePrepareContractWrite, useContractWrite } from 'wagmi';
import { Button } from '@mui/material';

const MOONBOOK: any = '0xb04cb6c52e73cf3e2753776030ce85a36549c9c2';

const ListButton = ({ id, price }: any) => {
  const { config }: any = usePrepareContractWrite({
    address: MOONBOOK,
    abi: [
      {
        inputs: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'uint96',
            name: 'price',
            type: 'uint96',
          },
        ],
        name: 'list',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
    ],
    functionName: 'list',
    args: [id, price],
  });
  const { data, isLoading, isSuccess, write } = useContractWrite(config);

  console.log('\n\n\n');
  console.log('list');
  console.log('data', data);
  console.log('isLoading', isLoading);
  console.log('isSuccess', isSuccess);
  console.log('\n\n\n');

  return (
    <Button fullWidth size="large" type="submit" variant="contained" onClick={() => write?.()}>
      List
    </Button>
  );
};

export default ListButton;
