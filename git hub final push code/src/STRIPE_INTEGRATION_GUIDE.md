# 🔵 Stripe Integration Guide for GPIS

## ✅ Complete Step-by-Step Instructions

### **Step 1: Create Stripe Account (2 minutes)**

1. Go to: **https://stripe.com/**
2. Click **"Start now"** or **"Sign in"**
3. Fill in:
   - **Email:** your-email@example.com
   - **Full name:** Your Name
   - **Country:** India (or your country)
   - **Password:** Create a secure password
4. Click **"Create account"**
5. ✅ You're automatically in **TEST MODE** - no verification needed!

---

### **Step 2: Get Your Test API Keys (1 minute)**

1. After signup, you'll see the **Stripe Dashboard**
2. Look at the top - make sure **"Test mode"** toggle is ON (it should be ON by default)
3. **Option A:** Quick access from banner
   - You might see a banner: "Get your test API keys"
   - Click it to go directly to keys page
   
4. **Option B:** Navigate manually
   - Click **"Developers"** in the left sidebar
   - Click **"API keys"**

5. You'll see TWO keys:
   ```
   Publishable key: pk_test_51XXXXXXXXXXXXXX
   Secret key:      sk_test_51XXXXXXXXXXXXXX (click "Reveal test key")
   ```

6. **Click "Reveal test key token"** to see the Secret key
7. **Copy the Secret key** (starts with `sk_test_`)

---

### **Step 3: Add to GPIS (2 minutes)**

1. **Login to GPIS** using demo credentials:
   - Email: `admin@gpis.in`
   - Password: `admin123`

2. Click **"API Keys Manager"** in the navigation

3. Click **"+ Add API Key"** button

4. Fill in the form:
   ```
   Key Name:        Stripe Test Key
   Provider:        Stripe (select from dropdown)
   Environment:     Sandbox
   API Key Value:   sk_test_51XXXXXXXXXXXXXX (paste your Secret key)
   API Secret:      (leave empty - not needed for Stripe)
   Endpoint URL:    https://api.stripe.com/v1/charges
   ```

5. Click **"Add Key"**

---

### **Step 4: Test Connection**

1. In the API Keys Manager, find your Stripe key card
2. Click the **🌐 WiFi icon** (Test Connection button)
3. Wait for result:
   - ✅ **Green:** "Successfully connected to Stripe" - You're ready!
   - ❌ **Red:** Check the error message and verify your key

---

### **Step 5: View Live Transactions**

1. Click **"Lifecycle Tracker"** in navigation
2. You should see:
   - **🟢 "Live Mode"** badge at the top
   - **"Connected to 1 gateway - Showing X live transactions"**
3. If you see demo data, click **"Switch to Live"**
4. Click **"Refresh"** to reload transactions

---

## 🎯 **Important Notes for Stripe**

### **Key Differences from Razorpay:**

| Feature | Razorpay | Stripe |
|---------|----------|--------|
| **API Secret Required?** | ✅ Yes (mandatory) | ❌ No (secret key is the main key) |
| **Key Format** | `rzp_test_XXXX` | `sk_test_51XXXX` |
| **Auth Method** | Basic Auth (key:secret) | Bearer Token |
| **Setup Time** | 5 minutes | 3 minutes ⚡ |

### **Understanding Stripe Keys:**

- **Secret Key (sk_test_):** Use this in GPIS - it's your authentication key
- **Publishable Key (pk_test_):** For client-side (not needed for GPIS)
- **Test Mode:** Free forever, no real money involved
- **Live Mode:** Requires business verification (not needed for hackathon)

---

## 📊 **What You'll See in GPIS:**

Once connected, GPIS will show:
- ✅ All your test charges from Stripe
- ✅ Payment amounts in original currency (USD, EUR, etc.)
- ✅ Payment status (succeeded, failed, pending)
- ✅ Complete lifecycle tracking
- ✅ Real-time data updates

---

## 🔧 **Troubleshooting:**

### **Problem: 401 Unauthorized**
**Solution:** 
- Make sure you copied the **Secret key** (starts with `sk_test_`)
- NOT the Publishable key (starts with `pk_test_`)
- Reveal the key in Stripe dashboard before copying

### **Problem: No transactions showing**
**Solution:**
- Create test charges in Stripe dashboard first
- Go to: Developers → Events → Create test event
- Or use Stripe's test card numbers to make payments

### **Problem: Connection test fails**
**Solution:**
- Verify endpoint: `https://api.stripe.com/v1/charges`
- Make sure Test mode is ON in Stripe
- Try generating a new Secret key

---

## 🎪 **Create Test Transactions in Stripe:**

Want to see data in GPIS? Create test payments:

1. **Go to Stripe Dashboard → Payments**
2. Click **"Create payment"**
3. Use test card: `4242 4242 4242 4242`
4. Expiry: Any future date (e.g., 12/25)
5. CVC: Any 3 digits (e.g., 123)
6. Amount: Any amount (e.g., $100.00)
7. Click **"Pay"**
8. Return to GPIS → Lifecycle Tracker → Refresh
9. See your test payment! 🎉

---

## 🚀 **Quick Copy-Paste Template:**

```
Key Name:        Stripe Test
Provider:        Stripe
Environment:     Sandbox
API Key Value:   [Paste sk_test_ key here]
API Secret:      [Leave empty]
Endpoint URL:    https://api.stripe.com/v1/charges
```

---

## 🎯 **For Your Hackathon:**

**Demo Script:**
1. "I've integrated Stripe's payment API..."
2. [Show API Keys Manager with Stripe key]
3. "Click Test Connection to verify credentials..."
4. [Green checkmark appears]
5. "Now let's see live transactions in Lifecycle Tracker..."
6. [Switch to Live Mode, show real Stripe charges]
7. "GPIS automatically tracks each payment's complete journey from Stripe!" 🏆

---

## 📞 **Need Help?**

- **Stripe Docs:** https://stripe.com/docs/api
- **GPIS Support:** Check the troubleshooting section in API Keys Manager
- **Test Cards:** https://stripe.com/docs/testing

---

**✅ You're now ready to demo Stripe integration at your hackathon!**
