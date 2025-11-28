import noAvatar from '../../../assets/images/no_avatar.png';
import css from './FriendListItem.module.css';

const FriendListItem = ({ avatar, name = 'Unknown', isOnline = false }) => {
  return (
    <div className={css.friendCard}>
      <img
        src={avatar || noAvatar}
        className={css.friendImg}
        alt="Avatar"
        width="48"
        onError={e => {
          e.target.onerror = null;
          e.target.src = noAvatar;
        }}
      />
      <div className={css.friendDetailWrap}>
        <p className={css.friendTitle}>{name}</p>
        <p
          className={
            isOnline ? css.friendStatusOnline : css.friendStatusOffline
          }
        >
          {isOnline ? 'Online' : 'Offline'}
        </p>
      </div>
    </div>
  );
};

export default FriendListItem;
