import { User, Settings } from "lucide-react";
import styles from "../styles/ProfileCard.module.css";

const ProfileCard = ({ user }) => (
  <div className={styles.card}>
    <div className={styles.header}>
      <h3>Personal Information</h3>
      <p>Update your profile details</p>
    </div>

    <div className={styles.content}>
      <div className={styles.profileHeader}>
        <div className={styles.avatar}>
          <User />
        </div>
        <div>
          <h3>{user.name}</h3>
          <p>{user.role}</p>
          <p>Employee ID: {user.employeeId}</p>
        </div>
      </div>

      <div className={styles.formGrid}>
        <div>
          <label>Email</label>
          <input type="email" value={user.email} readOnly />
        </div>
        <div>
          <label>Phone</label>
          <input type="tel" placeholder="+1 (555) 123-4567" />
        </div>
        <div>
          <label>Department</label>
          <input type="text" value={user.department} readOnly />
        </div>
        <div>
          <label>Manager</label>
          <input type="text" value="Sarah Johnson" readOnly />
        </div>
        <div>
          <label>Start Date</label>
          <input type="text" value="2023-01-15" readOnly />
        </div>
        <div>
          <label>Location</label>
          <input type="text" placeholder="New York, NY" />
        </div>
      </div>

      <div className={styles.actions}>
        <button>
          <Settings /> Update Profile
        </button>
        <button>Change Password</button>
      </div>
    </div>
  </div>
);

export default ProfileCard;
