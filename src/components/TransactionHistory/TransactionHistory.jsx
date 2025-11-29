import TransactionHistoryItem from './TransactionHistoryItem/TransactionHistoryItem';
import css from './TransactionHistory.module.css';

const TransactionHistory = ({ transactionHistory }) => {
  return (
    <table className={css.transactionHistoryContainer}>
      <thead>
        <tr className={css.transactionHistoryTitle}>
          <th>Type</th>
          <th>Amount</th>
          <th>Currency</th>
        </tr>
      </thead>
      <tbody>
        {Array.isArray(transactionHistory) &&
          transactionHistory.length > 0 &&
          transactionHistory.filter((transaction) => transaction?.id).map((transaction) => (
            <TransactionHistoryItem
              key={transaction?.id}
              transaction={transaction}
            />
          ))}
      </tbody>
    </table>
  );
};
export default TransactionHistory;
