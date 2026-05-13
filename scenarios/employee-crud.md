# Employee Create and Delete test cases

> **Scenario:** Create, Search and Delete an Employee. Verify valid and invalid login of the employee.

---

## Precondition

- Navigate to `https://opensource-demo.orangehrmlive.com/web/index.php/auth/login`
- Login as Admin — Username: `Admin` | Password: `admin123`
- Admin user is logged in successfully

---

## HRM_01 · Create Employee

**Steps**
1. Go to **PIM** from the left menu
2. Click **Add Employee** tab
3. Fill in all the fields with valid details in **Employee Full Name** section
4. Enable **Create Login Details** toggle
5. Enter **User Name** and **Password** details
6. Set **Status** as **Enabled**
4. Click **Save**

**Expected Results**
- Employee created successfully
- Personal Details page is displayed

---

## HRM_02 · Valid Employee Login

**Steps**
1. Open a new browser window
2. Login with the newly created employee credentials

**Expected Results**
- Employee user logs in successfully

---
