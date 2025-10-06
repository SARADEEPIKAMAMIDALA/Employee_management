import { Plus, CheckCircle, Clock } from "lucide-react";
import styles from "../styles/LeaveCard.module.css";

const LeaveCard = ({ leaveBalance, myLeaveRequests }) => (
  <div className={styles.container}>
    <div className={styles.header}>
      <div>
        <h2>Leave Management</h2>
        <p>Apply for leave and track your requests</p>
      </div>
      <button className={styles.applyBtn}>
        <Plus /> Apply for Leave
      </button>
    </div>

    <div className={styles.grid2}>
      <div className={styles.balanceCard}>
        <h3>Leave Balance</h3>
        <div className={styles.list}>
          {Object.entries(leaveBalance).map(([type, balance]) => (
            <div key={type} className={styles.balanceItem}>
              <div>
                <p>{type} Leave</p>
                <p>{balance.used} used of {balance.total} days</p>
              </div>
              <div>
                <p>{balance.total - balance.used}</p>
                <p>days left</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.applyCard}>
        <h3>Apply for Leave</h3>
        <form className={styles.form}>
          <select>
            <option>Select leave type</option>
            <option>Vacation</option>
            <option>Sick Leave</option>
            <option>Personal</option>
          </select>
          <div className={styles.dateGrid}>
            <input type="date" />
            <input type="date" />
          </div>
          <textarea rows="3" placeholder="Reason for leave..."></textarea>
          <button type="submit">Submit Request</button>
        </form>
      </div>
    </div>

    <div className={styles.requestsCard}>
      <h3>My Leave Requests</h3>
      <div className={styles.requestsList}>
        {myLeaveRequests.map((request) => (
          <div key={request.id} className={styles.requestItem}>
            <div>
              <span className={styles.type}>{request.type}</span>
              <span className={styles.dates}>{request.dates}</span>
              <p>{request.reason}</p>
            </div>
            <span className={`${styles.status} ${request.status === "Approved" ? styles.approved : styles.pending}`}>
              {request.status === "Approved" && <CheckCircle />}
              {request.status === "Pending" && <Clock />}
              {request.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default LeaveCard;
