import './App.css';
import userData from '../assets/CONSTANTS/userData.json';
import friends from '../assets/CONSTANTS/friends.json';
import Profile from './Profile/Profile';
import FriendList from './FriendList/FriendList';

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
    </>
  );
}

export default App;
