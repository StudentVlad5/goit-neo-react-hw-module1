import css from './Profile.module.css';

const Profile = ({ name, tag, location, image, stats }) => {
  return (
    <div className={css.userProfileContainer}>
      <div className={css.userInfoWrapper}>
        <img className={css.userAvatar} src={image} alt="User avatar" />
        <p className={css.userName + ' ' + css.userParam}>{name}</p>
        <p className={css.userParam}>@{tag}</p>
        <p className={css.userParam}>{location}</p>
      </div>

      <ul className={css.statsUserContainer}>
        <li className={css.statsItemWrap}>
          <span>Followers</span>
          <span>{stats?.followers}</span>
        </li>
        <li className={css.statsItemWrap}>
          <span>Views</span>
          <span>{stats?.views}</span>
        </li>
        <li className={css.statsItemWrap}>
          <span>Likes</span>
          <span>{stats?.likes}</span>
        </li>
      </ul>
    </div>
  );
};
export default Profile;
