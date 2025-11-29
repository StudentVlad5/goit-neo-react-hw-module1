import css from './TransactionHistoryItem.module.css';
const TransactionHistoryItem = ({ transaction }) => {
  const {
    id = "default",
    type = 'No type',
    amount = '0',
    currency = 'No data',
  } = transaction;
  return (
    <tr data-set={id} className={css.row}>
      <td>{type}</td>
      <td>{amount}</td>
      <td>{currency}</td>
    </tr>
  );
};

export default TransactionHistoryItem;
