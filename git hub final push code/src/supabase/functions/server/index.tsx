import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";
import * as notifications from "./notifications.tsx";

const app = new Hono();

// Create Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-6dfbceff/health", (c) => {
  return c.json({ status: "ok" });
});

// ============ TRANSACTIONS ============

// Get all transactions
app.get("/make-server-6dfbceff/transactions", async (c) => {
  try {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    
    if (error) {
      console.error('Error fetching transactions:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ data });
  } catch (err) {
    console.error('Server error fetching transactions:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Get single transaction with stages
app.get("/make-server-6dfbceff/transactions/:id", async (c) => {
  try {
    const transactionId = c.req.param('id');
    
    const { data, error } = await supabase
      .from('transactions')
      .select(`
        *,
        payment_stages(*)
      `)
      .eq('transaction_id', transactionId)
      .single();
    
    if (error) {
      console.error('Error fetching transaction:', error);
      return c.json({ error: error.message }, 404);
    }
    
    return c.json({ data });
  } catch (err) {
    console.error('Server error fetching transaction:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// ============ ALERTS ============

// Get alerts
app.get("/make-server-6dfbceff/alerts", async (c) => {
  try {
    const includeRead = c.req.query('includeRead') === 'true';
    
    let query = supabase
      .from('alerts')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!includeRead) {
      query = query.eq('is_read', false);
    }
    
    const { data, error } = await query.limit(50);
    
    if (error) {
      console.error('Error fetching alerts:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ data });
  } catch (err) {
    console.error('Server error fetching alerts:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Mark alert as read
app.put("/make-server-6dfbceff/alerts/:id/read", async (c) => {
  try {
    const alertId = c.req.param('id');
    
    const { data, error } = await supabase
      .from('alerts')
      .update({ is_read: true })
      .eq('id', alertId)
      .select()
      .single();
    
    if (error) {
      console.error('Error marking alert as read:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ data });
  } catch (err) {
    console.error('Server error marking alert as read:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// ============ MERCHANT RISK SCORES ============

// Get merchant risk scores
app.get("/make-server-6dfbceff/merchant-risk-scores", async (c) => {
  try {
    const { data, error } = await supabase
      .from('merchant_risk_scores')
      .select('*')
      .order('risk_score', { ascending: false });
    
    if (error) {
      console.error('Error fetching merchant risk scores:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ data });
  } catch (err) {
    console.error('Server error fetching merchant risk scores:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// ============ GATEWAY PERFORMANCE ============

// Get gateway performance
app.get("/make-server-6dfbceff/gateway-performance", async (c) => {
  try {
    const { data, error } = await supabase
      .from('gateway_performance')
      .select('*')
      .order('success_rate', { ascending: false });
    
    if (error) {
      console.error('Error fetching gateway performance:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ data });
  } catch (err) {
    console.error('Server error fetching gateway performance:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// ============ FAILURE ROOT CAUSES ============

// Get failure root causes
app.get("/make-server-6dfbceff/failure-root-causes", async (c) => {
  try {
    const { data, error } = await supabase
      .from('failure_root_causes')
      .select('*')
      .order('total_count', { ascending: false });
    
    if (error) {
      console.error('Error fetching failure root causes:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ data });
  } catch (err) {
    console.error('Server error fetching failure root causes:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// ============ API KEYS ============

// Get all API keys
app.get("/make-server-6dfbceff/api-keys", async (c) => {
  try {
    // Return empty array for demo mode - API keys are managed in localStorage
    return c.json({ data: [] });
  } catch (err) {
    console.error('Server error fetching API keys:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Create API key
app.post("/make-server-6dfbceff/api-keys", async (c) => {
  try {
    const body = await c.req.json();
    
    // Return success for demo mode - API keys are managed in localStorage
    return c.json({ 
      data: { 
        id: Date.now().toString(),
        ...body,
        created_at: new Date().toISOString() 
      } 
    });
  } catch (err) {
    console.error('Server error creating API key:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Update API key
app.put("/make-server-6dfbceff/api-keys/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    
    // Return success for demo mode - API keys are managed in localStorage
    return c.json({ 
      data: { 
        id,
        ...body,
        updated_at: new Date().toISOString() 
      } 
    });
  } catch (err) {
    console.error('Server error updating API key:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Delete API key
app.delete("/make-server-6dfbceff/api-keys/:id", async (c) => {
  try {
    // Return success for demo mode - API keys are managed in localStorage
    return c.json({ success: true });
  } catch (err) {
    console.error('Server error deleting API key:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// ============ GATEWAY PROXY (For calling external APIs) ============

// Proxy endpoint for calling payment gateway APIs
app.post("/make-server-6dfbceff/gateway-proxy", async (c) => {
  try {
    const body = await c.req.json();
    const { provider, endpoint_url, api_key, api_secret, environment } = body;

    console.log(`Gateway proxy request for ${provider} (${environment})`);

    // Validate required fields
    if (!provider || !api_key) {
      return c.json({ error: 'Provider and API key are required' }, 400);
    }

    // If no endpoint URL provided, return mock data for demo
    if (!endpoint_url) {
      console.log(`No endpoint URL provided for ${provider}, returning mock data`);
      return c.json({ 
        transactions: generateMockTransactions(provider),
        message: 'Demo data (no endpoint configured)'
      });
    }

    // Make actual API call to the gateway
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      // Add authentication based on provider
      if (provider.toLowerCase() === 'razorpay') {
        // Razorpay uses Basic Auth with base64 encoding
        if (!api_secret) {
          console.error('Razorpay requires API secret for authentication');
          return c.json({ 
            transactions: generateMockTransactions(provider),
            message: '⚠️ API Secret missing for Razorpay - using demo data',
            warning: 'Please add your API Secret in API Keys Manager'
          });
        }
        const auth = btoa(`${api_key}:${api_secret}`);
        headers['Authorization'] = `Basic ${auth}`;
        console.log(`Razorpay auth header created for key: ${api_key.substring(0, 12)}...`);
      } else if (provider.toLowerCase() === 'stripe') {
        // Stripe uses Bearer token authentication with secret key
        headers['Authorization'] = `Bearer ${api_key}`;
        console.log(`Stripe auth header created for key: ${api_key.substring(0, 12)}...`);
        // Stripe requires specific API version header (optional but recommended)
        headers['Stripe-Version'] = '2023-10-16';
      } else if (provider.toLowerCase() === 'paytm') {
        // Paytm uses custom headers
        headers['MID'] = api_key;
        if (api_secret) headers['CHECKSUMHASH'] = api_secret;
      } else if (provider.toLowerCase() === 'phonepe') {
        // PhonePe uses X-VERIFY header
        headers['X-VERIFY'] = api_key;
      } else {
        // Generic API key header
        headers['X-API-Key'] = api_key;
        headers['Authorization'] = `Bearer ${api_key}`;
      }

      // Build the final URL with any necessary parameters
      let finalUrl = endpoint_url;
      
      // Stripe: Add query parameters if using charges endpoint
      if (provider.toLowerCase() === 'stripe' && endpoint_url.includes('/v1/charges')) {
        const url = new URL(endpoint_url);
        if (!url.searchParams.has('limit')) {
          url.searchParams.set('limit', '100');
        }
        finalUrl = url.toString();
      }
      
      // Stripe: If using balance endpoint, switch to charges for transaction data
      if (provider.toLowerCase() === 'stripe' && endpoint_url.includes('/v1/balance')) {
        finalUrl = endpoint_url.replace('/v1/balance', '/v1/charges?limit=100');
        console.log(`Stripe: Switching from balance to charges endpoint for transaction data`);
      }
      
      console.log(`Calling ${finalUrl} with provider: ${provider}`);
      const response = await fetch(finalUrl, { 
        method: 'GET',
        headers 
      });

      const responseText = await response.text();
      console.log(`Gateway response status: ${response.status}`);

      if (!response.ok) {
        console.error(`Gateway API error: ${response.status} ${response.statusText}`);
        console.error(`URL attempted: ${finalUrl}`);
        console.error(`Response body: ${responseText.substring(0, 500)}`);
        
        let errorMessage = 'API call failed';
        if (response.status === 401) {
          errorMessage = '🔐 Authentication Failed - Check your API key and secret';
        } else if (response.status === 403) {
          errorMessage = '🚫 Access Forbidden - API key may lack permissions';
        } else if (response.status === 404) {
          errorMessage = '🔍 Endpoint Not Found - Check your endpoint URL';
        } else if (response.status === 429) {
          errorMessage = '⏱️ Rate Limit Exceeded - Too many requests';
        }
        
        // Return mock data as fallback
        return c.json({ 
          transactions: generateMockTransactions(provider),
          message: `${errorMessage} - showing demo data`,
          error_details: {
            status: response.status,
            statusText: response.statusText,
            body: responseText.substring(0, 200)
          }
        });
      }

      const data = JSON.parse(responseText);
      
      // Transform response based on provider
      const transactions = normalizeGatewayResponse(data, provider);

      console.log(`Successfully fetched ${transactions.length} transactions from ${provider}`);
      
      // If no transactions found, return helpful message
      if (transactions.length === 0) {
        console.log(`No transactions found in ${provider} account`);
        return c.json({ 
          transactions: generateMockTransactions(provider), 
          message: `✅ Connected to ${provider} - No transactions found yet. Showing demo data.`,
          is_empty: true 
        });
      }
      
      return c.json({ transactions, message: `✅ Live data from ${provider} (${transactions.length} transactions)` });
    } catch (fetchError: any) {
      console.error(`Error calling gateway API:`, fetchError);
      // Return mock data as fallback
      return c.json({ 
        transactions: generateMockTransactions(provider),
        message: `⚠️ Connection failed - ${fetchError.message}`,
        error_details: fetchError.toString()
      });
    }
  } catch (err: any) {
    console.error('Server error in gateway proxy:', err);
    return c.json({ error: err.message || 'Internal server error' }, 500);
  }
});

// Test gateway connection
app.post("/make-server-6dfbceff/gateway-test", async (c) => {
  try {
    const body = await c.req.json();
    const { provider, endpoint_url, api_key, api_secret } = body;

    if (!endpoint_url) {
      return c.json({ 
        success: true, 
        message: 'No endpoint configured - using mock data mode' 
      });
    }

    // Attempt to connect to the gateway
    const headers: Record<string, string> = {};
    
    if (provider.toLowerCase() === 'razorpay') {
      const auth = btoa(`${api_key}:${api_secret || ''}`);
      headers['Authorization'] = `Basic ${auth}`;
    } else if (provider.toLowerCase() === 'stripe') {
      // Stripe uses Bearer token authentication
      headers['Authorization'] = `Bearer ${api_key}`;
      headers['Stripe-Version'] = '2023-10-16';
    } else {
      headers['X-API-Key'] = api_key;
    }

    const response = await fetch(endpoint_url, { 
      method: 'GET',
      headers 
    });

    if (response.ok) {
      return c.json({ 
        success: true, 
        message: `Successfully connected to ${provider}` 
      });
    } else {
      // Get error details
      let errorText = response.statusText;
      try {
        const errorData = await response.text();
        errorText = errorData.substring(0, 200);
      } catch (e) {
        // Ignore if can't parse
      }
      
      // Provider-specific error messages
      let helpText = '';
      if (provider.toLowerCase() === 'stripe' && response.status === 401) {
        helpText = '\n💡 Make sure you\'re using the Secret Key (starts with sk_test_), not the Publishable Key';
      } else if (provider.toLowerCase() === 'razorpay' && response.status === 401) {
        helpText = '\n💡 Verify both Key ID and Key Secret are correct';
      }
      
      return c.json({ 
        success: false, 
        error: `Connection failed: ${response.status} ${response.statusText}${helpText}`,
        details: errorText
      });
    }
  } catch (err: any) {
    return c.json({ 
      success: false, 
      error: err.message || 'Connection test failed' 
    });
  }
});

// Helper: Generate mock transactions for demo
function generateMockTransactions(provider: string) {
  const merchants = ['Flipkart', 'Amazon', 'Swiggy', 'Zomato', 'BookMyShow'];
  const statuses = ['captured', 'authorized', 'failed'];
  
  return Array.from({ length: 5 }, (_, i) => ({
    id: `TXN-${Date.now()}-${i}`,
    merchant_name: merchants[i % merchants.length],
    amount: Math.floor(Math.random() * 100000) + 500,
    currency: 'INR',
    status: statuses[i % statuses.length],
    gateway: provider,
    created_at: new Date(Date.now() - i * 3600000).toISOString(),
    payment_method: 'UPI',
  }));
}

// Helper: Normalize gateway responses
function normalizeGatewayResponse(data: any, provider: string) {
  // Handle different gateway response formats
  if (Array.isArray(data)) {
    return data;
  }
  
  // Stripe format - has 'data' array with charges/payments
  if (provider.toLowerCase() === 'stripe' && data.data) {
    return data.data;
  }
  
  if (data.items) {
    return data.items; // Razorpay format
  }
  
  if (data.transactions) {
    return data.transactions;
  }
  
  return [data]; // Single transaction
}

// ============ USER ACTIVITY ============

// Get user activity
app.get("/make-server-6dfbceff/user-activity/:email", async (c) => {
  try {
    const email = c.req.param('email');
    const limit = parseInt(c.req.query('limit') || '10');
    
    const { data, error } = await supabase
      .from('user_activity_log')
      .select('*')
      .eq('user_email', email)
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) {
      console.error('Error fetching user activity:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ data });
  } catch (err) {
    console.error('Server error fetching user activity:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Log user activity
app.post("/make-server-6dfbceff/user-activity", async (c) => {
  try {
    const body = await c.req.json();
    
    const { data, error } = await supabase
      .from('user_activity_log')
      .insert(body)
      .select()
      .single();
    
    if (error) {
      console.error('Error logging user activity:', error);
      return c.json({ error: error.message }, 500);
    }
    
    return c.json({ data });
  } catch (err) {
    console.error('Server error logging user activity:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// ============ NOTIFICATIONS ============

// Get notifications for user
app.get("/make-server-6dfbceff/notifications/:userId", async (c) => {
  try {
    const userId = c.req.param('userId');
    const data = await notifications.getNotifications(userId);
    return c.json({ data });
  } catch (err) {
    console.error('Server error fetching notifications:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Generate new notifications
app.post("/make-server-6dfbceff/notifications/generate", async (c) => {
  try {
    const body = await c.req.json();
    const { userId } = body;
    
    if (!userId) {
      return c.json({ error: 'userId is required' }, 400);
    }
    
    const data = await notifications.generateNotifications(userId);
    return c.json({ data });
  } catch (err) {
    console.error('Server error generating notifications:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Mark notification as read
app.put("/make-server-6dfbceff/notifications/:userId/:notificationId/read", async (c) => {
  try {
    const userId = c.req.param('userId');
    const notificationId = c.req.param('notificationId');
    
    await notifications.markAsRead(userId, notificationId);
    return c.json({ success: true });
  } catch (err) {
    console.error('Server error marking notification as read:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Mark all notifications as read
app.put("/make-server-6dfbceff/notifications/:userId/read-all", async (c) => {
  try {
    const userId = c.req.param('userId');
    await notifications.markAllAsRead(userId);
    return c.json({ success: true });
  } catch (err) {
    console.error('Server error marking all notifications as read:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

Deno.serve(app.fetch);