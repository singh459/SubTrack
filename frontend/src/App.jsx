
import { useState, useEffect } from "react";
import "./App.css";
import Analytics from "./Analytics";
import Layout from "./Layout";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const categories = [
  "Entertainment", "Music", "Education", "Fitness",
  "Software", "Storage", "Other"
];

const emptyForm = {
  name: "",
  amount: "",
  billingCycle: "Monthly",
  category: "Entertainment",
  startDate: new Date().toISOString().split("T")[0],
  nextRenewalDate: "",
  reminderDays: 3,
  status: "Active"
};

const styles = `
.dashboard-page { color:#f5f3ff; }
.dashboard-header {
  display:flex;justify-content:space-between;align-items:center;
  gap:15px;flex-wrap:wrap;margin-bottom:25px;
}
.dashboard-header h1 {font-size:28px;margin:8px 0;}
.dashboard-header p {color:#aaa3bd;margin:0;}
.dashboard-actions,.dash-form-buttons,.dash-controls,.dash-manage {
  display:flex;gap:9px;flex-wrap:wrap;
}
.dash-btn {
  border:0;border-radius:10px;padding:11px 16px;
  cursor:pointer;font-weight:600;font-size:13px;
}
.dash-primary {background:linear-gradient(120deg,#8955e8,#a77afa);color:white;}
.dash-secondary {background:#211c32;color:#ddd2ff;border:1px solid #39304f;}
.dash-btn:disabled {opacity:.6;cursor:not-allowed;}
.dash-stats {
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));
  gap:15px;margin-bottom:22px;
}
.dash-stat,.dash-panel,.analytics-card,.budget-panel,.insight-card {
  background:#171426;border:1px solid #302744;border-radius:16px;padding:20px;
}
.dash-stat small,.budget-value small {color:#aaa3bd;font-size:11px;}
.dash-stat h2 {font-size:25px;margin:12px 0 5px;}
.dash-stat p {color:#9189a7;font-size:12px;margin:0;}
.dash-panel h3 {margin:0 0 16px;font-size:18px;}
.dash-content {display:grid;grid-template-columns:1fr;gap:18px;margin:20px 0;}
.dash-sub-list {display:flex;flex-direction:column;gap:12px;}
.dash-sub {
  display:flex;align-items:center;justify-content:space-between;
  gap:12px;padding:15px;background:#211c32;border:1px solid #302744;
  border-radius:12px;
}
.dash-sub-left {display:flex;align-items:center;gap:12px;min-width:0;}
.dash-sub-icon {
  width:42px;height:42px;flex-shrink:0;border-radius:12px;
  display:grid;place-items:center;background:#39275c;color:#c5a8ff;
  font-weight:700;font-size:17px;
}
.dash-sub-info {min-width:0;}
.dash-sub-info strong {display:block;overflow-wrap:anywhere;}
.dash-sub-info small {display:block;color:#aaa3bd;margin-top:5px;}
.dash-sub-right {text-align:right;flex-shrink:0;}
.dash-sub-right strong {display:block;}
.dash-sub-right small {color:#aaa3bd;}
.dash-status {
  display:inline-block;padding:5px 9px;border-radius:20px;
  font-size:11px;margin-top:7px;background:#253b32;color:#8ce0b2;
}
.dash-status.Paused {background:#42371f;color:#f4cf80;}
.dash-status.Cancelled {background:#48262f;color:#ff9aaa;}
.dash-empty {color:#aaa3bd;padding:24px 5px;text-align:center;}
.dash-renewal {
  padding:13px 0;border-bottom:1px solid #302744;
  display:flex;justify-content:space-between;gap:12px;font-size:13px;
}
.dash-renewal:last-child {border:0;}
.dash-renewal small {display:block;color:#aaa3bd;margin-top:5px;}
.dash-table-title {
  display:flex;justify-content:space-between;align-items:center;
  flex-wrap:wrap;gap:12px;margin-bottom:18px;
}
.dash-table-title h3 {margin:0;}
.dash-controls select,.dash-search {
  background:#211c32;color:white;border:1px solid #39304f;
  border-radius:8px;padding:10px 12px;font-size:13px;outline:none;
}
.dash-search {min-width:210px;}
.dash-search::placeholder {color:#9289a6;}
.dash-small-btn {
  background:#302744;color:#ddd2ff;border:0;padding:7px 10px;
  border-radius:7px;cursor:pointer;font-size:12px;
}
.dash-delete {color:#ff9aaa;}
.dash-form-wrap {
  background:#171426;border:1px solid #59417f;
  border-radius:17px;padding:22px;margin-bottom:22px;
}
.dash-form-wrap h3 {margin:0 0 18px;}
.dash-form {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;}
.dash-field {display:flex;flex-direction:column;gap:7px;}
.dash-field label {color:#c9c1d8;font-size:13px;}
.dash-field input,.dash-field select {
  width:100%;box-sizing:border-box;padding:12px;border-radius:9px;
  background:#211c32;color:white;border:1px solid #403652;outline:none;
}
.dash-field input:focus,.dash-field select:focus {border-color:#a77afa;}
.dash-message {color:#ff9aaa;font-size:13px;margin:12px 0;}
.dash-success {color:#8ce0b2;font-size:13px;margin:12px 0;}
.dash-loading {color:#bba4ec;padding:25px;text-align:center;}
.budget-panel {
  background:linear-gradient(135deg,#1d1730,#171426);
  border-color:#59417f;margin-bottom:22px;
}
.budget-heading {
  display:flex;justify-content:space-between;align-items:center;
  gap:12px;flex-wrap:wrap;
}
.budget-heading h3 {margin:0 0 6px;font-size:19px;}
.budget-heading p {color:#aaa3bd;font-size:12px;margin:0;}
.budget-edit-button {
  border:1px solid #59417f;background:#302744;color:#e3d5ff;
  padding:9px 13px;border-radius:9px;cursor:pointer;font-size:12px;
}
.budget-values {
  display:grid;grid-template-columns:repeat(3,minmax(0,1fr));
  gap:13px;margin:22px 0;
}
.budget-value {
  background:#211c32;border:1px solid #39304f;
  border-radius:12px;padding:15px;
}
.budget-value strong {display:block;font-size:20px;margin-top:8px;overflow-wrap:anywhere;}
.budget-progress-track {
  height:13px;background:#302744;border-radius:20px;overflow:hidden;margin:12px 0 9px;
}
.budget-progress-fill {
  height:100%;border-radius:20px;
  background:linear-gradient(90deg,#8955e8,#b28aff);
  transition:width .5s ease;
}
.budget-progress-fill.warning {background:linear-gradient(90deg,#d99a37,#f4cf80);}
.budget-progress-fill.danger {background:linear-gradient(90deg,#d94362,#ff8197);}
.budget-progress-caption {
  display:flex;justify-content:space-between;gap:10px;color:#aaa3bd;font-size:12px;
}
.budget-alert {margin-top:15px;padding:12px 14px;border-radius:10px;font-size:13px;line-height:1.5;}
.budget-alert.safe {background:#20372f;color:#8ce0b2;}
.budget-alert.warning {background:#42371f;color:#f4cf80;}
.budget-alert.danger {background:#48262f;color:#ff9aaa;}
.budget-editor {
  display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;
  margin-top:20px;padding-top:18px;border-top:1px solid #39304f;
}
.budget-editor .dash-field {flex:1;min-width:180px;}
.budget-message {font-size:12px;margin-top:12px;}
.profile-card {
  max-width:650px;margin:0 auto;background:#171426;
  border:1px solid #59417f;border-radius:18px;padding:26px;
}
.profile-card h2 {margin:0 0 8px;}
.profile-card > p {color:#aaa3bd;margin:0 0 24px;font-size:13px;}
.profile-avatar {
  width:105px;height:105px;border-radius:50%;overflow:hidden;
  display:flex;align-items:center;justify-content:center;
  background:linear-gradient(135deg,#8955e8,#b28aff);
  font-size:38px;font-weight:700;margin:20px auto 12px;border:3px solid #a77afa;
}
.profile-avatar img {width:100%;height:100%;object-fit:cover;}
.profile-picture-area {text-align:center;margin-bottom:25px;}
.profile-picture-area p {color:#aaa3bd;font-size:12px;margin:7px 0 12px;}
.profile-upload-label {
  display:inline-block;background:#302744;color:#ddd2ff;
  border:1px solid #59417f;padding:10px 16px;border-radius:9px;
  cursor:pointer;font-size:13px;
}
.profile-info {
  background:#211c32;border:1px solid #39304f;
  border-radius:12px;padding:16px;margin-bottom:20px;
}
.profile-info small {color:#aaa3bd;display:block;margin-bottom:6px;}
.profile-info strong {overflow-wrap:anywhere;}
.profile-divider {border:0;border-top:1px solid #39304f;margin:28px 0;}
.password-section h3 {margin-bottom:7px;}
.password-section > p {color:#aaa3bd;font-size:13px;margin-bottom:18px;}
.profile-password-input {margin-bottom:15px;}
.danger-zone {
  background:#28151f;
  border:1px solid #743448;
  border-radius:13px;
  padding:20px;
  margin-top:20px;
}
.danger-zone h3 {
  color:#ff9aaa;
  margin:0 0 10px;
}
.danger-zone > p {
  color:#c5a5ae;
  font-size:13px;
  line-height:1.7;
  margin-bottom:20px;
}
.danger-zone .dash-field label {
  color:#e8c5ce;
}
.danger-zone .dash-field input {
  border-color:#743448;
}
.danger-zone button:hover {
  background:#b83250 !important;
}
.notification-wrapper {position:relative;}
.notification-bell {
  position:relative;width:43px;height:43px;display:flex;align-items:center;
  justify-content:center;background:#211c32;border:1px solid #39304f;
  color:#e5d9ff;border-radius:11px;font-size:20px;cursor:pointer;
}
.notification-badge {
  position:absolute;top:-7px;right:-7px;min-width:19px;height:19px;padding:0 5px;
  display:flex;align-items:center;justify-content:center;background:#ef526b;
  color:white;border:2px solid #0b0a16;border-radius:20px;font-size:10px;font-weight:800;
}
.notification-dropdown {
  position:absolute;top:55px;right:0;width:350px;max-width:calc(100vw - 35px);
  z-index:1000;background:#171426;border:1px solid #59417f;
  border-radius:15px;padding:17px;box-shadow:0 18px 55px #0009;
}
.notification-header {
  display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:15px;
}
.notification-header strong {font-size:15px;}
.notification-header button,.notification-read-btn,.notification-footer button {
  border:0;background:transparent;color:#b69bff;font-size:11px;cursor:pointer;
}
.notification-item {
  padding:13px 10px;border-radius:10px;background:#211c32;
  margin-bottom:9px;border:1px solid #302744;
}
.notification-item.unread {border-color:#7250a8;background:#2b2140;}
.notification-item-top {display:flex;align-items:flex-start;gap:10px;}
.notification-icon {
  width:33px;height:33px;flex-shrink:0;display:grid;place-items:center;
  border-radius:9px;background:#39275c;font-size:16px;
}
.notification-details {flex:1;min-width:0;}
.notification-details strong {font-size:12px;display:block;}
.notification-details small {
  display:block;color:#aaa3bd;font-size:11px;margin-top:5px;line-height:1.5;
}
.notification-read-btn {margin-top:9px;}
.notification-empty {padding:25px 10px;text-align:center;color:#aaa3bd;font-size:12px;line-height:1.7;}
.notification-empty span {font-size:27px;display:block;margin-bottom:8px;}
.notification-footer {border-top:1px solid #39304f;padding-top:12px;margin-top:8px;text-align:center;}
.insights-grid {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;}
.insight-card small {color:#aaa3bd;font-size:11px;}
.insight-card h2 {font-size:25px;margin:12px 0 6px;}
.insight-card p {font-size:12px;color:#aaa3bd;margin:0;line-height:1.6;}
.insight-row {
  display:flex;justify-content:space-between;gap:12px;
  padding:12px 0;border-bottom:1px solid #302744;font-size:13px;
}
.insight-row:last-child {border:0;}
.insight-row span {color:#aaa3bd;}
.insight-select {
  display:flex;align-items:center;gap:10px;padding:11px 0;
  border-bottom:1px solid #302744;font-size:13px;
}
.insight-select input {accent-color:#a77afa;width:16px;height:16px;}
@media(max-width:900px) {
  .dash-stats {grid-template-columns:repeat(2,minmax(0,1fr));}
}
@media(max-width:650px) {
  .budget-values,.insights-grid {grid-template-columns:1fr;}
}
@media(max-width:550px) {
  .dash-form {grid-template-columns:1fr;}
  .dash-stat {padding:15px;}
  .dash-stat h2 {font-size:21px;}
  .dash-sub {align-items:flex-start;flex-direction:column;}
  .dash-sub-right {text-align:left;width:100%;}
  .dash-search {min-width:100%;}
  .profile-card {padding:18px;}
  .notification-dropdown {right:-70px;}
}
`;

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("subtrackUser")) || null;
    } catch {
      return null;
    }
  });

  const [page, setPage] = useState(() =>
    localStorage.getItem("subtrackToken") ? "dashboard" : "home"
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [subscriptions, setSubscriptions] = useState([]);
  const [fetching, setFetching] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [subscriptionMessage, setSubscriptionMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profileMessage, setProfileMessage] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileFile, setProfileFile] = useState(null);
  const [profilePreview, setProfilePreview] = useState("");
  const [pictureSaving, setPictureSaving] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);

  // Account deletion states
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteMessage, setDeleteMessage] = useState("");
  const [deleteSaving, setDeleteSaving] = useState(false);

  const [notificationOpen, setNotificationOpen] = useState(false);
  const [readNotificationIds, setReadNotificationIds] = useState([]);

  const [monthlyBudget, setMonthlyBudget] = useState(0);
  const [budgetInput, setBudgetInput] = useState("");
  const [budgetEditorOpen, setBudgetEditorOpen] = useState(false);
  const [budgetSaving, setBudgetSaving] = useState(false);
  const [budgetMessage, setBudgetMessage] = useState("");
  const [budgetSuccess, setBudgetSuccess] = useState("");

  const [selectedSavingsIds, setSelectedSavingsIds] = useState([]);

  const getToken = () => localStorage.getItem("subtrackToken");
  const getNotificationStorageKey = () =>
    `subtrackReadNotifications_${user?._id || user?.id || "user"}`;

  const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`
  });

  useEffect(() => {
    if (!user) {
      setReadNotificationIds([]);
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(getNotificationStorageKey())) || [];
      setReadNotificationIds(saved);
    } catch {
      setReadNotificationIds([]);
    }
  }, [user?._id, user?.id]);

  const fetchSubscriptions = async () => {
    setFetching(true);
    setSubscriptionMessage("");
    try {
      const response = await fetch(`${API_URL}/subscriptions`, {
        headers: authHeaders()
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not load subscriptions");
      setSubscriptions(data.subscriptions || []);
    } catch (error) {
      setSubscriptionMessage(error.message);
    } finally {
      setFetching(false);
    }
  };

  const fetchBudget = async () => {
    try {
      const response = await fetch(`${API_URL}/budget`, {
        headers: authHeaders()
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not load monthly budget");
      const savedBudget = Number(data.monthlyBudget) || 0;
      setMonthlyBudget(savedBudget);
      setBudgetInput(String(savedBudget));
    } catch (error) {
      setBudgetMessage(error.message);
    }
  };

  useEffect(() => {
    if (user && !["home", "login", "register"].includes(page)) {
      fetchSubscriptions();
      fetchBudget();
    }
  }, [page, user]);

  const handleBudgetSubmit = async (e) => {
    e.preventDefault();
    setBudgetMessage("");
    setBudgetSuccess("");
    const amount = Number(budgetInput);

    if (!Number.isFinite(amount) || amount < 0) {
      setBudgetMessage("Please enter a valid budget amount.");
      return;
    }

    setBudgetSaving(true);
    try {
      const response = await fetch(`${API_URL}/budget`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({ monthlyBudget: amount })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not update monthly budget");

      const savedBudget = Number(data.monthlyBudget) || 0;
      setMonthlyBudget(savedBudget);
      setBudgetInput(String(savedBudget));

      const updatedUser = { ...user, monthlyBudget: savedBudget };
      setUser(updatedUser);
      localStorage.setItem("subtrackUser", JSON.stringify(updatedUser));

      setBudgetEditorOpen(false);
      setBudgetSuccess("Your monthly budget has been saved successfully!");
    } catch (error) {
      setBudgetMessage(error.message || "Unable to save monthly budget");
    } finally {
      setBudgetSaving(false);
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const endpoint = page === "register" ? "register" : "login";
    const body = page === "register" ? { name, email, password } : { email, password };

    try {
      const response = await fetch(`${API_URL}/auth/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Something went wrong");

      localStorage.setItem("subtrackToken", data.token);
      localStorage.setItem("subtrackUser", JSON.stringify(data.user));
      setUser(data.user);
      setPage("dashboard");
      setName("");
      setEmail("");
      setPassword("");
      setMessage("");
    } catch (error) {
      setMessage(error.message || "Unable to connect to the server");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("subtrackToken");
    localStorage.removeItem("subtrackUser");
    setUser(null);
    setSubscriptions([]);
    setReadNotificationIds([]);
    setNotificationOpen(false);
    setMonthlyBudget(0);
    setBudgetInput("");
    setBudgetEditorOpen(false);
    setFormVisible(false);
    setPage("home");
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setSubscriptionMessage("");
    setFormVisible(true);
    setPage("subscriptions");
  };

  const openEditForm = (subscription) => {
    setEditingId(subscription._id);
    setForm({
      name: subscription.name || "",
      amount: subscription.amount || "",
      billingCycle: subscription.billingCycle || "Monthly",
      category: subscription.category || "Other",
      startDate: subscription.startDate
        ? new Date(subscription.startDate).toISOString().split("T")[0] : "",
      nextRenewalDate: subscription.nextRenewalDate
        ? new Date(subscription.nextRenewalDate).toISOString().split("T")[0] : "",
      reminderDays: subscription.reminderDays ?? 3,
      status: subscription.status || "Active"
    });
    setSubscriptionMessage("");
    setFormVisible(true);
    setPage("subscriptions");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscriptionSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSubscriptionMessage("");

    try {
      const payload = {
        ...form,
        amount: Number(form.amount),
        reminderDays: Number(form.reminderDays)
      };
      const url = editingId
        ? `${API_URL}/subscriptions/${editingId}`
        : `${API_URL}/subscriptions`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: authHeaders(),
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not save subscription");

      setFormVisible(false);
      setEditingId(null);
      setForm(emptyForm);
      await fetchSubscriptions();
    } catch (error) {
      setSubscriptionMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteSubscription = async (id) => {
    if (!window.confirm("Are you sure you want to delete this subscription?")) return;
    try {
      const response = await fetch(`${API_URL}/subscriptions/${id}`, {
        method: "DELETE",
        headers: authHeaders()
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not delete subscription");
      await fetchSubscriptions();
    } catch (error) {
      setSubscriptionMessage(error.message);
    }
  };

  const changeStatus = async (subscription, status) => {
    try {
      const response = await fetch(`${API_URL}/subscriptions/${subscription._id}`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({ status })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not update status");
      await fetchSubscriptions();
    } catch (error) {
      setSubscriptionMessage(error.message);
    }
  };

  const openProfile = () => {
    setProfileName(user?.name || "");
    setProfileEmail(user?.email || "");
    setProfileMessage("");
    setProfileSuccess("");
    setProfilePreview("");
    setProfileFile(null);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordMessage("");
    setPasswordSuccess("");
    setDeletePassword("");
    setDeleteMessage("");
    setNotificationOpen(false);
    setPage("profile");
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileSaving(true);
    setProfileMessage("");
    setProfileSuccess("");
    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({ name: profileName, email: profileEmail })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not update profile");

      setUser(data.user);
      localStorage.setItem("subtrackUser", JSON.stringify(data.user));
      setProfileName(data.user.name);
      setProfileEmail(data.user.email);
      setProfileSuccess("Your profile has been updated successfully!");
    } catch (error) {
      setProfileMessage(error.message || "Unable to update profile");
    } finally {
      setProfileSaving(false);
    }
  };

  const handlePictureSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    if (!selectedFile.type.startsWith("image/")) {
      setProfileMessage("Please select a valid image.");
      return;
    }
    if (selectedFile.size > 2 * 1024 * 1024) {
      setProfileMessage("Image must be smaller than 2 MB.");
      return;
    }
    setProfileFile(selectedFile);
    setProfilePreview(URL.createObjectURL(selectedFile));
    setProfileMessage("");
    setProfileSuccess("");
  };

  const handlePictureUpload = async () => {
    if (!profileFile) {
      setProfileMessage("Please choose a picture first.");
      return;
    }
    setPictureSaving(true);
    setProfileMessage("");
    setProfileSuccess("");
    try {
      const formData = new FormData();
      formData.append("profilePicture", profileFile);
      const response = await fetch(`${API_URL}/auth/profile-picture`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${getToken()}` },
        body: formData
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not upload picture");

      setUser(data.user);
      localStorage.setItem("subtrackUser", JSON.stringify(data.user));
      setProfileFile(null);
      setProfilePreview("");
      setProfileSuccess("Your profile picture has been updated!");
    } catch (error) {
      setProfileMessage(error.message || "Unable to upload picture");
    } finally {
      setPictureSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPasswordMessage("");
    setPasswordSuccess("");

    if (newPassword !== confirmPassword) {
      setPasswordMessage("New password and confirmation do not match.");
      return;
    }
    if (newPassword.length < 6) {
      setPasswordMessage("New password must contain at least 6 characters.");
      return;
    }

    setPasswordSaving(true);
    try {
      const response = await fetch(`${API_URL}/auth/change-password`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({ currentPassword, newPassword })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not change password");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordSuccess("Password changed successfully!");
    } catch (error) {
      setPasswordMessage(error.message || "Unable to change password");
    } finally {
      setPasswordSaving(false);
    }
  };

  // Permanently delete the logged-in account and its subscriptions.
  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setDeleteMessage("");

    if (!deletePassword.trim()) {
      setDeleteMessage("Please enter your current password.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete your SubTrack account and all associated subscriptions? This action cannot be undone."
    );

    if (!confirmed) return;

    setDeleteSaving(true);

    try {
      const response = await fetch(`${API_URL}/auth/delete-account`, {
        method: "DELETE",
        headers: authHeaders(),
        body: JSON.stringify({ password: deletePassword })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not delete your account.");
      }

      localStorage.removeItem(getNotificationStorageKey());

      window.alert(
        data.message || "Your account has been deleted successfully."
      );

      setDeletePassword("");
      logout();
    } catch (error) {
      setDeleteMessage(error.message || "Unable to delete your account.");
    } finally {
      setDeleteSaving(false);
    }
  };

  const monthlyEquivalent = (subscription) => {
    const amount = Number(subscription.amount) || 0;
    if (subscription.billingCycle === "Quarterly") return amount / 3;
    if (subscription.billingCycle === "Yearly") return amount / 12;
    return amount;
  };

  const activeSubscriptions = subscriptions.filter(sub => sub.status === "Active");
  const monthlyTotal = activeSubscriptions.reduce(
    (total, sub) => total + monthlyEquivalent(sub), 0
  );
  const yearlyTotal = monthlyTotal * 12;

  const remainingBudget = monthlyBudget - monthlyTotal;
  const budgetPercentage = monthlyBudget > 0 ? (monthlyTotal / monthlyBudget) * 100 : 0;
  const budgetProgress = Math.min(budgetPercentage, 100);
  const budgetStatus = monthlyBudget <= 0 ? "unset"
    : budgetPercentage >= 100 ? "danger"
    : budgetPercentage >= 80 ? "warning" : "safe";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getDaysRemaining = (date) => {
    const renewal = new Date(date);
    renewal.setHours(0, 0, 0, 0);
    return Math.ceil((renewal - today) / (1000 * 60 * 60 * 24));
  };

  const upcomingRenewals = activeSubscriptions
    .filter(sub => {
      if (!sub.nextRenewalDate) return false;
      const days = getDaysRemaining(sub.nextRenewalDate);
      return days >= 0 && days <= 30;
    })
    .sort((a, b) => new Date(a.nextRenewalDate) - new Date(b.nextRenewalDate));

  const notifications = activeSubscriptions
    .filter(sub => {
      if (!sub.nextRenewalDate) return false;
      const days = getDaysRemaining(sub.nextRenewalDate);
      return days >= 0 && days <= Number(sub.reminderDays ?? 3);
    })
    .map(sub => {
      const days = getDaysRemaining(sub.nextRenewalDate);
      const dateKey = new Date(sub.nextRenewalDate).toISOString().split("T")[0];
      let timing = "Due today";
      if (days === 1) timing = "Due tomorrow";
      if (days > 1) timing = `Due in ${days} days`;
      return {
        id: `${sub._id}-${dateKey}`,
        name: sub.name,
        amount: sub.amount,
        timing,
        days,
        renewalDate: sub.nextRenewalDate
      };
    })
    .sort((a, b) => a.days - b.days);

  const unreadNotifications = notifications.filter(
    item => !readNotificationIds.includes(item.id)
  );

  const markNotificationRead = (id) => {
    const updated = [...new Set([...readNotificationIds, id])];
    setReadNotificationIds(updated);
    localStorage.setItem(getNotificationStorageKey(), JSON.stringify(updated));
  };

  const markAllNotificationsRead = () => {
    const allIds = notifications.map(item => item.id);
    setReadNotificationIds(allIds);
    localStorage.setItem(getNotificationStorageKey(), JSON.stringify(allIds));
  };

  const visibleSubscriptions = subscriptions.filter(sub => {
    const matchesFilter = filter === "All" || sub.status === filter;
    const matchesSearch = sub.name?.toLowerCase().includes(searchTerm.toLowerCase().trim());
    return matchesFilter && matchesSearch;
  });

  const formatMoney = (amount) => new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount || 0);

  const daysUntil = (date) => {
    const days = getDaysRemaining(date);
    if (days === 0) return "Due today";
    if (days === 1) return "Tomorrow";
    if (days < 0) return "Overdue";
    return `In ${days} days`;
  };

  const categoryTotals = activeSubscriptions.reduce((totals, sub) => {
    const category = sub.category || "Other";
    totals[category] = (totals[category] || 0) + monthlyEquivalent(sub);
    return totals;
  }, {});

  const topCategory = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])[0];

  const mostExpensive = [...activeSubscriptions].sort(
    (a, b) => monthlyEquivalent(b) - monthlyEquivalent(a)
  )[0];

  const selectedSavings = activeSubscriptions.filter(
    sub => selectedSavingsIds.includes(sub._id)
  );
  const potentialMonthlySavings = selectedSavings.reduce(
    (total, sub) => total + monthlyEquivalent(sub), 0
  );
  const potentialYearlySavings = potentialMonthlySavings * 12;

  const toggleSavingsSelection = (id) => {
    setSelectedSavingsIds(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  };

  const notificationBell = (
    <div className="notification-wrapper">
      <button
        className="notification-bell"
        onClick={() => setNotificationOpen(!notificationOpen)}
        aria-label="Open notifications"
        title="Notifications"
      >
        🔔
        {unreadNotifications.length > 0 && (
          <span className="notification-badge">
            {unreadNotifications.length > 99 ? "99+" : unreadNotifications.length}
          </span>
        )}
      </button>

      {notificationOpen && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <strong>Notifications</strong>
            {unreadNotifications.length > 0 && (
              <button onClick={markAllNotificationsRead}>Mark all as read</button>
            )}
          </div>

          {notifications.length === 0 ? (
            <div className="notification-empty">
              <span>🎉</span>
              You're all caught up!
              <br />No renewal reminders right now.
            </div>
          ) : notifications.map(notification => {
            const isRead = readNotificationIds.includes(notification.id);
            return (
              <div
                className={`notification-item ${isRead ? "" : "unread"}`}
                key={notification.id}
              >
                <div className="notification-item-top">
                  <div className="notification-icon">🔔</div>
                  <div className="notification-details">
                    <strong>{notification.name} renewal</strong>
                    <small>
                      {notification.timing} · {formatMoney(notification.amount)}
                      <br />
                      {new Date(notification.renewalDate).toLocaleDateString("en-IN")}
                    </small>
                  </div>
                </div>
                {!isRead ? (
                  <button
                    className="notification-read-btn"
                    onClick={() => markNotificationRead(notification.id)}
                  >
                    ✓ Mark as read
                  </button>
                ) : (
                  <small style={{ color: "#8ce0b2", fontSize: 10 }}>✓ Read</small>
                )}
              </div>
            );
          })}

          <div className="notification-footer">
            <button onClick={() => {
              setNotificationOpen(false);
              setPage("dashboard");
            }}>
              View Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderSubscriptionForm = () => (
    formVisible && (
      <section className="dash-form-wrap">
        <h3>{editingId ? "✏️ Edit Subscription" : "✨ Add a New Subscription"}</h3>
        <form className="dash-form" onSubmit={handleSubscriptionSubmit}>
          <div className="dash-field">
            <label>Subscription Name</label>
            <input
              type="text"
              placeholder="e.g. Netflix"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="dash-field">
            <label>Amount (₹)</label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              placeholder="e.g. 649"
              value={form.amount}
              onChange={e => setForm({ ...form, amount: e.target.value })}
              required
            />
          </div>
          <div className="dash-field">
            <label>Billing Cycle</label>
            <select
              value={form.billingCycle}
              onChange={e => setForm({ ...form, billingCycle: e.target.value })}
            >
              <option>Monthly</option><option>Quarterly</option><option>Yearly</option>
            </select>
          </div>
          <div className="dash-field">
            <label>Category</label>
            <select
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
            >
              {categories.map(category => <option key={category}>{category}</option>)}
            </select>
          </div>
          <div className="dash-field">
            <label>Start Date</label>
            <input
              type="date"
              value={form.startDate}
              onChange={e => setForm({ ...form, startDate: e.target.value })}
            />
          </div>
          <div className="dash-field">
            <label>Next Renewal Date</label>
            <input
              type="date"
              value={form.nextRenewalDate}
              onChange={e => setForm({ ...form, nextRenewalDate: e.target.value })}
              required
            />
          </div>
          <div className="dash-field">
            <label>Remind Me Before (Days)</label>
            <input
              type="number"
              min="0"
              max="30"
              value={form.reminderDays}
              onChange={e => setForm({ ...form, reminderDays: e.target.value })}
            />
          </div>
          {editingId && (
            <div className="dash-field">
              <label>Status</label>
              <select
                value={form.status}
                onChange={e => setForm({ ...form, status: e.target.value })}
              >
                <option>Active</option><option>Paused</option><option>Cancelled</option>
              </select>
            </div>
          )}
          <div className="dash-field">
            <label>Account</label>
            <input value={user.email} disabled />
          </div>
          <div className="dash-field">
            <label>Reminder Setting</label>
            <input value={`${form.reminderDays} days before renewal`} disabled />
          </div>
          <div className="dash-form-buttons" style={{ gridColumn: "1 / -1" }}>
            <button className="dash-btn dash-primary" type="submit" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Save Changes" : "Add Subscription"}
            </button>
            <button
              className="dash-btn dash-secondary"
              type="button"
              onClick={() => {
                setFormVisible(false);
                setEditingId(null);
                setForm(emptyForm);
                setSubscriptionMessage("");
              }}
            >
              Cancel
            </button>
          </div>
        </form>
        {subscriptionMessage && <p className="dash-message">{subscriptionMessage}</p>}
      </section>
    )
  );

  const renderSubscriptionList = () => (
    <section className="dash-panel">
      <div className="dash-table-title">
        <h3>📦 Your Subscriptions</h3>
        <div className="dash-controls">
          <input
            className="dash-search"
            type="search"
            placeholder="🔍 Search subscriptions..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option>All</option><option>Active</option>
            <option>Paused</option><option>Cancelled</option>
          </select>
        </div>
      </div>

      {fetching ? (
        <p className="dash-loading">Loading your subscriptions...</p>
      ) : visibleSubscriptions.length === 0 ? (
        <div className="dash-empty">
          {subscriptions.length === 0 ? (
            <>
              <h2>🌱 Nothing here yet!</h2>
              <p>Add your first subscription to start tracking your expenses.</p>
              <button className="dash-btn dash-primary" onClick={openAddForm}>
                + Add Your First Subscription
              </button>
            </>
          ) : (
            <>
              <h2>🔎 No matching subscriptions</h2>
              <p>Try another search term or change the status filter.</p>
              <button
                className="dash-btn dash-secondary"
                onClick={() => { setSearchTerm(""); setFilter("All"); }}
              >
                Clear Search and Filter
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="dash-sub-list">
          {visibleSubscriptions.map(sub => (
            <div className="dash-sub" key={sub._id}>
              <div className="dash-sub-left">
                <div className="dash-sub-icon">
                  {sub.name?.charAt(0).toUpperCase()}
                </div>
                <div className="dash-sub-info">
                  <strong>{sub.name}</strong>
                  <small>{sub.category} · {sub.billingCycle}</small>
                  <span className={`dash-status ${sub.status}`}>{sub.status}</span>
                </div>
              </div>
              <div className="dash-sub-right">
                <strong>{formatMoney(sub.amount)}</strong>
                <small>
                  Renews: {sub.nextRenewalDate
                    ? new Date(sub.nextRenewalDate).toLocaleDateString("en-IN")
                    : "Not set"}
                </small>
                <div className="dash-manage" style={{ marginTop: 9 }}>
                  <button className="dash-small-btn" onClick={() => openEditForm(sub)}>Edit</button>
                  {sub.status === "Active" && (
                    <button className="dash-small-btn" onClick={() => changeStatus(sub, "Paused")}>
                      Pause
                    </button>
                  )}
                  {sub.status === "Paused" && (
                    <button className="dash-small-btn" onClick={() => changeStatus(sub, "Active")}>
                      Resume
                    </button>
                  )}
                  {sub.status !== "Cancelled" && (
                    <button className="dash-small-btn" onClick={() => changeStatus(sub, "Cancelled")}>
                      Cancel
                    </button>
                  )}
                  <button
                    className="dash-small-btn dash-delete"
                    onClick={() => deleteSubscription(sub._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );

  const renderBudgetManager = () => (
    <section className="budget-panel">
      <div className="budget-heading">
        <div>
          <h3>💰 Monthly Budget Manager</h3>
          <p>Set a spending limit and keep your subscriptions under control.</p>
        </div>
        <button
          className="budget-edit-button"
          onClick={() => {
            setBudgetInput(String(monthlyBudget));
            setBudgetMessage("");
            setBudgetSuccess("");
            setBudgetEditorOpen(!budgetEditorOpen);
          }}
        >
          {budgetEditorOpen ? "Close" : monthlyBudget > 0 ? "✏️ Edit Budget" : "+ Set Budget"}
        </button>
      </div>

      <div className="budget-values">
        <div className="budget-value">
          <small>MONTHLY BUDGET</small>
          <strong>{formatMoney(monthlyBudget)}</strong>
        </div>
        <div className="budget-value">
          <small>MONTHLY SPENDING</small>
          <strong>{formatMoney(monthlyTotal)}</strong>
        </div>
        <div className="budget-value">
          <small>{remainingBudget >= 0 ? "REMAINING BUDGET" : "BUDGET EXCEEDED"}</small>
          <strong style={{
            color: monthlyBudget > 0 && remainingBudget < 0 ? "#ff9aaa" : "#8ce0b2"
          }}>
            {formatMoney(Math.abs(remainingBudget))}
            {monthlyBudget > 0 && remainingBudget < 0 ? " over" : ""}
          </strong>
        </div>
      </div>

      {monthlyBudget > 0 ? (
        <>
          <div className="budget-progress-caption">
            <span>Budget usage</span><strong>{budgetPercentage.toFixed(1)}%</strong>
          </div>
          <div className="budget-progress-track">
            <div
              className={`budget-progress-fill ${budgetStatus}`}
              style={{ width: `${budgetProgress}%` }}
            />
          </div>
          <div className="budget-progress-caption">
            <span>{formatMoney(monthlyTotal)} spent</span>
            <span>{formatMoney(monthlyBudget)} limit</span>
          </div>
          {budgetStatus === "danger" && (
            <div className="budget-alert danger">
              🚨 You have exceeded your monthly budget. Review your active subscriptions.
            </div>
          )}
          {budgetStatus === "warning" && (
            <div className="budget-alert warning">
              ⚠️ You have used at least 80% of your monthly budget.
            </div>
          )}
          {budgetStatus === "safe" && (
            <div className="budget-alert safe">
              ✓ You're within your monthly budget. Keep up the good work!
            </div>
          )}
        </>
      ) : (
        <div className="budget-alert warning">
          💡 You haven't set a monthly budget yet. Set one to monitor your spending.
        </div>
      )}

      {budgetEditorOpen && (
        <form className="budget-editor" onSubmit={handleBudgetSubmit}>
          <div className="dash-field">
            <label>Set Your Monthly Budget (₹)</label>
            <input
              type="number"
              min="0"
              step="1"
              placeholder="Example: 5000"
              value={budgetInput}
              onChange={e => setBudgetInput(e.target.value)}
              required
            />
          </div>
          <div className="dash-form-buttons">
            <button className="dash-btn dash-primary" type="submit" disabled={budgetSaving}>
              {budgetSaving ? "Saving..." : "Save Budget"}
            </button>
            <button
              className="dash-btn dash-secondary"
              type="button"
              onClick={() => {
                setBudgetEditorOpen(false);
                setBudgetInput(String(monthlyBudget));
                setBudgetMessage("");
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
      {budgetMessage && <p className="dash-message budget-message">{budgetMessage}</p>}
      {budgetSuccess && <p className="dash-success budget-message">{budgetSuccess}</p>}
    </section>
  );

  const renderProfile = () => (
    <section className="profile-card">
      <div className="profile-picture-area">
        <div className="profile-avatar">
          {(profilePreview || user.profileImage) ? (
            <img src={profilePreview || user.profileImage} alt="Profile" />
          ) : (
            (user.name || "U").charAt(0).toUpperCase()
          )}
        </div>
        <h2>My Profile</h2>
        <p>Manage your account and personal information.</p>
        <label className="profile-upload-label">
          📷 Choose Profile Picture
          <input
            type="file"
            accept="image/*"
            onChange={handlePictureSelect}
            style={{ display: "none" }}
          />
        </label>
        <p>JPG or PNG · Maximum size 2 MB</p>
        {profileFile && (
          <button
            className="dash-btn dash-primary"
            style={{ marginTop: 8 }}
            onClick={handlePictureUpload}
            disabled={pictureSaving}
          >
            {pictureSaving ? "Uploading..." : "Save Profile Picture"}
          </button>
        )}
      </div>

      <div className="profile-info">
        <small>ACCOUNT ID</small>
        <strong>{user.id || user._id || "Your SubTrack account"}</strong>
      </div>

      <form onSubmit={handleProfileSubmit}>
        <div className="dash-field" style={{ marginBottom: 17 }}>
          <label>Full Name</label>
          <input
            type="text"
            value={profileName}
            onChange={e => setProfileName(e.target.value)}
            placeholder="Enter your name"
            required
            minLength={2}
          />
        </div>
        <div className="dash-field">
          <label>Email Address</label>
          <input
            type="email"
            value={profileEmail}
            onChange={e => setProfileEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>
        {profileMessage && <p className="dash-message">{profileMessage}</p>}
        {profileSuccess && <p className="dash-success">{profileSuccess}</p>}
        <div className="dash-form-buttons">
          <button className="dash-btn dash-primary" type="submit" disabled={profileSaving}>
            {profileSaving ? "Saving..." : "Save Profile Changes"}
          </button>
          <button
            type="button"
            className="dash-btn dash-secondary"
            onClick={() => {
              setProfileName(user.name || "");
              setProfileEmail(user.email || "");
              setProfileMessage("");
              setProfileSuccess("");
            }}
          >
            Reset
          </button>
        </div>
      </form>

      <hr className="profile-divider" />

      <form className="password-section" onSubmit={handlePasswordChange}>
        <h3>🔐 Change Password</h3>
        <p>Keep your SubTrack account secure by updating your password.</p>
        <div className="dash-field profile-password-input">
          <label>Current Password</label>
          <input
            type="password"
            value={currentPassword}
            onChange={e => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
            required
          />
        </div>
        <div className="dash-field profile-password-input">
          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            placeholder="Enter new password"
            minLength={6}
            required
          />
        </div>
        <div className="dash-field profile-password-input">
          <label>Confirm New Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            minLength={6}
            required
          />
        </div>
        {passwordMessage && <p className="dash-message">{passwordMessage}</p>}
        {passwordSuccess && <p className="dash-success">{passwordSuccess}</p>}
        <button className="dash-btn dash-primary" type="submit" disabled={passwordSaving}>
          {passwordSaving ? "Updating..." : "Update Password"}
        </button>
      </form>

      {/* Account deletion section */}
      <hr className="profile-divider" />

      <div className="danger-zone">
        <h3>⚠️ Danger Zone</h3>

        <p>
          Permanently delete your SubTrack account. This will also delete
          all subscriptions associated with your account. This action cannot
          be undone.
        </p>

        <form onSubmit={handleDeleteAccount}>
          <div className="dash-field">
            <label>Confirm Your Current Password</label>
            <input
              type="password"
              value={deletePassword}
              onChange={e => {
                setDeletePassword(e.target.value);
                setDeleteMessage("");
              }}
              placeholder="Enter your current password"
              autoComplete="current-password"
              required
            />
          </div>

          {deleteMessage && (
            <p className="dash-message">{deleteMessage}</p>
          )}

          <button
            className="dash-btn"
            type="submit"
            disabled={deleteSaving}
            style={{
              background: "#8f263d",
              color: "white",
              marginTop: 15
            }}
          >
            {deleteSaving ? "Deleting Account..." : "Permanently Delete My Account"}
          </button>
        </form>
      </div>
    </section>
  );

  const renderDashboard = () => (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="tag">✦ YOUR PERSONAL SPACE</span>
          <h1>Welcome back, {user.name}! 👋</h1>
          <p>Here's what's happening with your subscriptions.</p>
        </div>
        <div className="dashboard-actions">
          <button className="dash-btn dash-secondary" onClick={openProfile}>👤 Edit Profile</button>
          <button
            className="dash-btn dash-secondary"
            onClick={() => { fetchSubscriptions(); fetchBudget(); }}
          >
            ↻ Refresh
          </button>
          <button className="dash-btn dash-primary" onClick={openAddForm}>
            + Add Subscription
          </button>
        </div>
      </div>

      <section className="dash-stats">
        <div className="dash-stat">
          <small>MONTHLY SPENDING</small>
          <h2>{formatMoney(monthlyTotal)}</h2>
          <p>Estimated monthly equivalent</p>
        </div>
        <div className="dash-stat">
          <small>YEARLY SPENDING</small>
          <h2>{formatMoney(yearlyTotal)}</h2>
          <p>Estimated annual expense</p>
        </div>
        <div className="dash-stat">
          <small>ACTIVE SUBSCRIPTIONS</small>
          <h2>{activeSubscriptions.length}</h2>
          <p>Currently active services</p>
        </div>
        <div className="dash-stat">
          <small>UPCOMING RENEWALS</small>
          <h2>{upcomingRenewals.length}</h2>
          <p>Due within the next 30 days</p>
        </div>
      </section>

      <section className="dash-content">
        <div className="dash-panel">
          <h3>🔔 Upcoming Renewals</h3>
          {upcomingRenewals.length === 0 ? (
            <p className="dash-empty">No upcoming renewals in the next 30 days.</p>
          ) : upcomingRenewals.map(sub => (
            <div className="dash-renewal" key={sub._id}>
              <div>
                <strong>{sub.name}</strong>
                <small>{new Date(sub.nextRenewalDate).toLocaleDateString("en-IN")}</small>
              </div>
              <div style={{ textAlign: "right" }}>
                <strong>{formatMoney(sub.amount)}</strong>
                <small>{daysUntil(sub.nextRenewalDate)}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="dash-panel">
        <div className="dash-table-title">
          <h3>Recently Added Subscriptions</h3>
          <button className="dash-btn dash-secondary" onClick={() => setPage("subscriptions")}>
            View All →
          </button>
        </div>
        {subscriptions.length === 0 ? (
          <div className="dash-empty">
            <h2>🌱 Nothing here yet!</h2>
            <p>Add your first subscription to start tracking your expenses.</p>
            <button className="dash-btn dash-primary" onClick={openAddForm}>
              + Add Your First Subscription
            </button>
          </div>
        ) : (
          <div className="dash-sub-list">
            {subscriptions.slice(0, 4).map(sub => (
              <div className="dash-sub" key={sub._id}>
                <div className="dash-sub-left">
                  <div className="dash-sub-icon">{sub.name?.charAt(0).toUpperCase()}</div>
                  <div className="dash-sub-info">
                    <strong>{sub.name}</strong>
                    <small>{sub.category} · {sub.billingCycle}</small>
                    <span className={`dash-status ${sub.status}`}>{sub.status}</span>
                  </div>
                </div>
                <div className="dash-sub-right">
                  <strong>{formatMoney(sub.amount)}</strong>
                  <small>{sub.billingCycle}</small>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      <p style={{ textAlign: "center", color: "#89819e", marginTop: 25, fontSize: 12 }}>
        © 2026 SubTrack · Your subscriptions, all in one place.
      </p>
    </div>
  );

  const renderSubscriptions = () => (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>My Subscriptions 💳</h1>
          <p>Manage all your recurring payments in one place.</p>
        </div>
        <button className="dash-btn dash-primary" onClick={openAddForm}>
          + Add Subscription
        </button>
      </div>
      {renderSubscriptionForm()}
      {subscriptionMessage && !formVisible && (
        <p className="dash-message">{subscriptionMessage}</p>
      )}
      {renderSubscriptionList()}
    </div>
  );

  const renderAnalytics = () => (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Spending Analytics 📊</h1>
          <p>Understand where your subscription money goes.</p>
        </div>
      </div>
      <Analytics subscriptions={subscriptions} />
    </div>
  );

  const renderInsights = () => (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Smart Insights 🧠</h1>
          <p>Discover spending patterns and explore possible savings.</p>
        </div>
      </div>

      <div className="insights-grid">
        <div className="insight-card">
          <small>HIGHEST-COST SUBSCRIPTION</small>
          <h2>{mostExpensive ? mostExpensive.name : "No active subscriptions"}</h2>
          <p>
            {mostExpensive
              ? `${formatMoney(monthlyEquivalent(mostExpensive))} estimated per month`
              : "Add an active subscription to see this insight."}
          </p>
        </div>
        <div className="insight-card">
          <small>HIGHEST-SPENDING CATEGORY</small>
          <h2>{topCategory ? topCategory[0] : "No data yet"}</h2>
          <p>
            {topCategory
              ? `${formatMoney(topCategory[1])} estimated monthly spending`
              : "Your category breakdown will appear here."}
          </p>
        </div>
        <div className="insight-card">
          <small>ESTIMATED YEARLY SUBSCRIPTION COST</small>
          <h2>{formatMoney(yearlyTotal)}</h2>
          <p>Based on your currently active subscriptions.</p>
        </div>
        <div className="insight-card">
          <small>MONTHLY BUDGET USAGE</small>
          <h2>{monthlyBudget > 0 ? `${budgetPercentage.toFixed(1)}%` : "Not set"}</h2>
          <p>
            {monthlyBudget > 0
              ? `${formatMoney(monthlyTotal)} of ${formatMoney(monthlyBudget)} used`
              : "Set a monthly budget to monitor your spending."}
          </p>
        </div>
      </div>

      <section className="dash-panel" style={{ marginTop: 18 }}>
        <h3>📂 Spending by Category</h3>
        {Object.keys(categoryTotals).length === 0 ? (
          <p className="dash-empty">No active subscription data available yet.</p>
        ) : Object.entries(categoryTotals)
          .sort((a, b) => b[1] - a[1])
          .map(([category, amount]) => (
            <div className="insight-row" key={category}>
              <strong>{category}</strong>
              <span>{formatMoney(amount)} / month</span>
            </div>
          ))}
      </section>

      <section className="dash-panel" style={{ marginTop: 18 }}>
        <h3>💡 Potential Savings Calculator</h3>
        <p style={{ color: "#aaa3bd", fontSize: 13, lineHeight: 1.6 }}>
          Select subscriptions to simulate how much you could save if you cancelled them.
          This is an estimate only; selecting an item here does not cancel it.
        </p>

        {activeSubscriptions.length === 0 ? (
          <p className="dash-empty">Add active subscriptions to use the savings calculator.</p>
        ) : (
          <>
            {activeSubscriptions.map(sub => (
              <label className="insight-select" key={sub._id}>
                <input
                  type="checkbox"
                  checked={selectedSavingsIds.includes(sub._id)}
                  onChange={() => toggleSavingsSelection(sub._id)}
                />
                <span style={{ flex: 1 }}>{sub.name}</span>
                <strong>{formatMoney(monthlyEquivalent(sub))}/mo</strong>
              </label>
            ))}
            <div className="insight-row" style={{ marginTop: 14 }}>
              <strong>Potential monthly savings</strong>
              <strong>{formatMoney(potentialMonthlySavings)}</strong>
            </div>
            <div className="insight-row">
              <strong>Potential yearly savings</strong>
              <strong style={{ color: "#8ce0b2" }}>{formatMoney(potentialYearlySavings)}</strong>
            </div>
            <button
              className="dash-btn dash-secondary"
              style={{ marginTop: 14 }}
              onClick={() => setSelectedSavingsIds([])}
            >
              Clear Selection
            </button>
          </>
        )}
      </section>
    </div>
  );

  const renderHome = () => (
    <>
      <section className="hero" id="top">
        <div className="hero-content">
          <div className="tag">✦ YOUR MONEY, YOUR CONTROL</div>
          <h1>All your subscriptions.<br /><span>One smart place.</span></h1>
          <p>
            Take control of your recurring payments. Track subscriptions,
            monitor expenses and never miss a renewal again.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn" onClick={() => setPage("register")}>
              Start Tracking <span>→</span>
            </button>
            <a href="#features" className="secondary-btn">Explore Features</a>
          </div>
          <div className="trust-text">
            ✦ Simple tracking &nbsp; ✦ Smart reminders &nbsp; ✦ Better savings
          </div>
        </div>

        <div className="dashboard-preview">
          <div className="preview-top">
            <div>
              <span className="small-label">TOTAL MONTHLY SPENDING</span>
              <h2>₹2,499<span>.00</span></h2>
            </div>
            <div className="trend">↗ Monthly overview</div>
          </div>
          <div className="chart">
            <div className="chart-bar bar1"></div>
            <div className="chart-bar bar2"></div>
            <div className="chart-bar bar3"></div>
            <div className="chart-bar bar4"></div>
            <div className="chart-bar bar5"></div>
            <div className="chart-bar bar6"></div>
            <div className="chart-bar bar7"></div>
          </div>
          <div className="chart-labels">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span>
            <span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
          <div className="preview-divider"></div>
          <div className="subscription-heading">
            <strong>Your subscriptions</strong><span>3 Active</span>
          </div>
          <div className="subscription-item">
            <div className="service-icon netflix">N</div>
            <div className="service-name"><strong>Netflix</strong><span>Entertainment</span></div>
            <strong>₹649</strong>
          </div>
          <div className="subscription-item">
            <div className="service-icon spotify">♫</div>
            <div className="service-name"><strong>Spotify</strong><span>Music</span></div>
            <strong>₹119</strong>
          </div>
          <div className="subscription-item">
            <div className="service-icon youtube">▶</div>
            <div className="service-name"><strong>YouTube Premium</strong><span>Entertainment</span></div>
            <strong>₹149</strong>
          </div>
          <p className="demo-note">Illustrative dashboard preview</p>
        </div>
      </section>

      <section className="features" id="features">
        <div className="section-heading">
          <span>WHAT YOU GET</span>
          <h2>Manage smarter. Spend better.</h2>
          <p>Everything you need to stay on top of your subscriptions.</p>
        </div>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Expense Tracking</h3>
            <p>Keep track of your monthly and yearly subscription expenses.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔔</div>
            <h3>Renewal Reminders</h3>
            <p>Stay informed about upcoming renewals and avoid surprises.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Smart Analytics</h3>
            <p>Understand your spending habits with a clear overview.</p>
          </div>
        </div>
      </section>

      <section className="bottom-cta">
        <h2>Ready to take control?</h2>
        <p>Bring all your subscriptions together in one place.</p>
        <button className="primary-btn" onClick={() => setPage("register")}>
          Create Your Account →
        </button>
      </section>
      <footer>© 2026 SubTrack. Manage subscriptions the smarter way.</footer>
    </>
  );

  const renderAuth = () => (
    <section className="auth-section auth-split">
      <div className="auth-visual">
        <div className="auth-visual-glow auth-glow-one"></div>
        <div className="auth-visual-glow auth-glow-two"></div>
        <div className="auth-visual-content">
          <div className="auth-visual-tag">✦ YOUR MONEY, YOUR CONTROL</div>
          <h1>
            Every subscription.
            <br />One <span>smart place.</span>
          </h1>
          <p>
            Stay on top of recurring payments, keep an eye on your spending,
            and make every renewal count.
          </p>

          <div className="auth-artwork" aria-hidden="true">
            <div className="auth-float-icon auth-float-netflix">N</div>
            <div className="auth-float-icon auth-float-music">♫</div>
            <div className="auth-float-icon auth-float-play">▶</div>
            <div className="auth-mini-card">
              <div className="auth-mini-top">
                <div>
                  <span className="auth-mini-label">MONTHLY SPENDING</span>
                  <strong>₹2,499<span>.00</span></strong>
                </div>
                <span className="auth-mini-trend">↗ Overview</span>
              </div>
              <div className="auth-mini-chart">
                <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
              </div>
              <div className="auth-mini-days">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span>
                <span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
              <div className="auth-mini-divider"></div>
              <div className="auth-mini-list-heading">
                <strong>Your subscriptions</strong><span>3 Active</span>
              </div>
              <div className="auth-mini-sub">
                <span className="auth-mini-service netflix">N</span>
                <span><b>Netflix</b><small>Entertainment</small></span>
                <strong>₹649</strong>
              </div>
              <div className="auth-mini-sub">
                <span className="auth-mini-service spotify">♫</span>
                <span><b>Spotify</b><small>Music</small></span>
                <strong>₹119</strong>
              </div>
            </div>
            <div className="auth-floating-note auth-note-bell">🔔 <span>Renewal reminder</span></div>
            <div className="auth-floating-note auth-note-safe">✦ <span>Spend smarter</span></div>
          </div>
          <div className="auth-visual-foot">✦ Simple tracking &nbsp; ✦ Smart reminders &nbsp; ✦ Better savings</div>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <button className="back-btn" onClick={() => {
            setPage("home");
            setMessage("");
          }}>
            ← Back to home
          </button>
          <div className="logo auth-logo">Sub<span>Track.</span></div>
          <h2>{page === "register" ? "Create your account" : "Welcome back!"}</h2>
          <p>
            {page === "register"
              ? "Start managing your subscriptions today."
              : "Log in to manage your subscriptions."}
          </p>
          <form onSubmit={handleAuth}>
            {page === "register" && (
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={e => setName(e.target.value)}
                autoComplete="name"
                required
              />
            )}
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
            <input
              type="password"
              placeholder="Password (minimum 6 characters)"
              value={password}
              onChange={e => setPassword(e.target.value)}
              minLength={6}
              autoComplete={page === "register" ? "new-password" : "current-password"}
              required
            />
            {message && <p className="auth-message">{message}</p>}
            <button className="primary-btn auth-submit" type="submit" disabled={loading}>
              {loading ? "Please wait..." : page === "register" ? "Create Account" : "Login"}
            </button>
          </form>
          <div className="switch-auth">
            {page === "register" ? "Already have an account?" : "New to SubTrack?"}
            <button onClick={() => {
              setPage(page === "register" ? "login" : "register");
              setMessage("");
            }}>
              {page === "register" ? "Login" : "Register"}
            </button>
          </div>
          <div className="auth-secure-note">🔒 Your account details are kept secure.</div>
        </div>
      </div>
    </section>
  );

  const authenticatedPage = user && !["home", "login", "register"].includes(page);

  return (
    <div className="app">
      <style>{styles}</style>

      {!authenticatedPage && (
        <nav className="navbar">
          <div className="logo" onClick={() => setPage(user ? "dashboard" : "home")}>
            Sub<span>Track.</span>
          </div>
          <div className="nav-links">
            <a href="#top" onClick={() => setPage(user ? "dashboard" : "home")}>Home</a>
            {!user && <a href="#features" onClick={() => setPage("home")}>Features</a>}
          </div>
          <div className="nav-buttons">
            {user ? (
              <>
                <button className="login-btn" onClick={() => setPage("dashboard")}>Dashboard</button>
                <button className="signup-btn" onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <button className="login-btn" onClick={() => {
                  setMessage("");
                  setPage("login");
                }}>Login</button>
                <button className="signup-btn" onClick={() => {
                  setMessage("");
                  setPage("register");
                }}>Get Started</button>
              </>
            )}
          </div>
        </nav>
      )}

      {page === "home" && renderHome()}
      {(page === "login" || page === "register") && renderAuth()}

      {authenticatedPage && (
        <Layout
          activePage={page}
          onNavigate={(nextPage) => {
            setNotificationOpen(false);
            setPage(nextPage);
          }}
          user={user}
          onProfile={openProfile}
          onLogout={logout}
          notificationBell={notificationBell}
        >
          {page === "dashboard" && renderDashboard()}
          {page === "subscriptions" && renderSubscriptions()}
          {page === "analytics" && renderAnalytics()}
          {page === "budget" && (
            <div className="dashboard-page">
              <div className="dashboard-header">
                <div>
                  <h1>Budget Manager 💰</h1>
                  <p>Set a monthly spending limit and track your subscription expenses.</p>
                </div>
              </div>
              {renderBudgetManager()}
            </div>
          )}
          {page === "insights" && renderInsights()}
          {page === "profile" && (
            <div className="dashboard-page">
              {renderProfile()}
            </div>
          )}
        </Layout>
      )}
    </div>
  );
}

export default App;
