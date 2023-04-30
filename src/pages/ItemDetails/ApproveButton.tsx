import { usePrepareContractWrite, useContractWrite } from 'wagmi';
import { Button } from '@mui/material';

const MOONBOOK: any = '0xb04cb6c52e73cf3e2753776030ce85a36549c9c2';

const ApproveButton = ({ collectionAddress }: any) => {
  const { config }: any = usePrepareContractWrite({
    address: collectionAddress,
    abi: [
      {
        inputs: [
          {
            internalType: 'address',
            name: 'operator',
            type: 'address',
          },
          {
            internalType: 'bool',
            name: 'approved',
            type: 'bool',
          },
        ],
        name: 'setApprovalForAll',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
    ],
    functionName: 'setApprovalForAll',
    args: [MOONBOOK, true],
  });
  const { data, isLoading, isSuccess, write } = useContractWrite(config);

  console.log('\n\n\n');
  console.log('setApprovalForAll');
  console.log('data', data);
  console.log('isLoading', isLoading);
  console.log('isSuccess', isSuccess);
  console.log('\n\n\n');

  return (
    <Button fullWidth size="large" type="submit" variant="contained" onClick={() => write?.()}>
      Approve
    </Button>
  );
};

export default ApproveButton;
