interface PaymentStatusBadgeProps {
  status: string;
  isFulfilled: boolean;
}

const PaymentStatusBadge = ({ status, isFulfilled }: PaymentStatusBadgeProps) => {
  const getStatusText = () => {
    if (isFulfilled) return 'Fulfilled';
    if (status === 'Completed') return 'Paid';
    if (status === 'Pending') return 'Deposit';
    return status;
  };

  const getStatusStyles = () => {
    if (isFulfilled) return 'bg-green-500/20 text-green-500';
    if (status === 'Completed') return 'bg-green-500/20 text-green-500';
    if (status === 'Pending') return 'bg-[#252B47] text-[#385CEF]';
    return 'bg-yellow/20 text-yellow';
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs ${getStatusStyles()}`}>
      {getStatusText()}
    </span>
  );
};

export default PaymentStatusBadge;