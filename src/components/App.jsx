import './App.css';
import userData from '../assets/CONSTANTS/userData.json';
import friends from '../assets/CONSTANTS/friends.json';
import transactionHistory from '../assets/CONSTANTS/transactions.json';
import Profile from './Profile/Profile';
import FriendList from './FriendList/FriendList';
import TransactionHistory from './TransactionHistory/TransactionHistory';

function App() {
  return (
    <>
      <h1> Task 1</h1>
      <Profile
        name={userData?.username}
        tag={userData?.tag}
        location={userData?.location}
        image={userData?.avatar}
        stats={userData?.stats}
      />
      <h1> Task 2</h1>
      <FriendList friends={friends} />
      <h1> Task 3</h1>
      <TransactionHistory transactionHistory={transactionHistory} />
    </>
  );
}

export default App;
