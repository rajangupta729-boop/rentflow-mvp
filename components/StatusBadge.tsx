import clsx from 'clsx';

interface Props {
  status: string;
}

export function StatusBadge({ status }: Props) {
  const normalized = status.toLowerCase();
  const intent =
    normalized === 'paid' || normalized === 'resolved'
      ? 'success'
      : normalized === 'due' || normalized === 'open'
      ? 'warning'
      : 'danger';

  return <span className={clsx('pill', intent)}>{status}</span>;
}
