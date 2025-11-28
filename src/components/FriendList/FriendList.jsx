import FriendListItem from './FriendListItem/FriendListItem';
import css from './FriendList.module.css';

const FriendList = ({ friends }) => {
  return (
    <ul className={css.friendsContainer}>
      {friends &&
        Array.isArray(friends) &&
        friends.length > 0 &&
        friends.map(friend => {
          return (
            <li key={friend.id}>
              <FriendListItem
                avatar={friend?.avatar}
                name={friend?.name}
                isOnline={friend?.isOnline}
              />
            </li>
          );
        })}
    </ul>
  );
};

export default FriendList;
