# Firebase Rules Configuration Guide

Your Firebase project uses both **Cloud Firestore** and **Firebase Storage** without user authentication. When Firebase is initialized in Test Mode, it allows read/write access to everyone for 30 days. After 30 days, these permissions expire, causing the `Missing or insufficient permissions` error.

To restore functionality, follow the steps below to update your rules in the Firebase Console.

---

## 1. Cloud Firestore Rules

### How to apply:
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project: **jybli-d8124**.
3. In the left sidebar, click on **Firestore Database**.
4. Select the **Rules** tab.
5. Replace the existing rules with the code block below.
6. Click **Publish**.

### Rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Rules for the Applicants collection (used in join form, talent showcase, and admin dashboard)
    match /applicants/{document} {
      allow read, write: if true;
    }
    
    // Rules for the Client Staffing Requests (used in hire-staff form and admin dashboard)
    match /client_requests/{document} {
      allow read, write: if true;
    }
  }
}
```

---

## 2. Firebase Storage Rules

### How to apply:
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project: **jybli-d8124**.
3. In the left sidebar, click on **Storage**.
4. Select the **Rules** tab.
5. Replace the existing rules with the code block below.
6. Click **Publish**.

### Rules:
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Allow public uploads and reads for CVs
    match /cvs/{allPaths=**} {
      allow read, write: if true;
    }
    
    // Allow public uploads and reads for Profile Pictures
    match /pictures/{allPaths=**} {
      allow read, write: if true;
    }
  }
}
```

---

> [!WARNING]
> **Security Note:** Because these rules allow read and write access without authentication, anyone can write to these collections or upload files. If you plan to add authentication (login) for your admin dashboard or users in the future, you should update these rules to require `request.auth != null` for sensitive operations.
