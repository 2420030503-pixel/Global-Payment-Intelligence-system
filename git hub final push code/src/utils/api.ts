import { projectId, publicAnonKey } from './supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-6dfbceff`;

// Helper function for API calls
async function apiCall(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || `API call failed: ${response.statusText}`);
  }

  return response.json();
}

export const api = {
  // Transactions
  async getTransactions() {
    return apiCall('/transactions');
  },

  async getTransaction(transactionId: string) {
    return apiCall(`/transactions/${transactionId}`);
  },

  // Alerts
  async getAlerts(includeRead = false) {
    return apiCall(`/alerts?includeRead=${includeRead}`);
  },

  async markAlertAsRead(alertId: string) {
    return apiCall(`/alerts/${alertId}/read`, {
      method: 'PUT',
    });
  },

  // Merchant Risk Scores
  async getMerchantRiskScores() {
    return apiCall('/merchant-risk-scores');
  },

  // Gateway Performance
  async getGatewayPerformance() {
    return apiCall('/gateway-performance');
  },

  // Failure Root Causes
  async getFailureRootCauses() {
    return apiCall('/failure-root-causes');
  },

  // API Keys
  async getApiKeys() {
    return apiCall('/api-keys');
  },

  async createApiKey(apiKey: any) {
    return apiCall('/api-keys', {
      method: 'POST',
      body: JSON.stringify(apiKey),
    });
  },

  async updateApiKey(id: string, updates: any) {
    return apiCall(`/api-keys/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  async deleteApiKey(id: string) {
    return apiCall(`/api-keys/${id}`, {
      method: 'DELETE',
    });
  },

  // User Activity
  async getUserActivity(email: string, limit = 10) {
    return apiCall(`/user-activity/${email}?limit=${limit}`);
  },

  async logActivity(activity: any) {
    return apiCall('/user-activity', {
      method: 'POST',
      body: JSON.stringify(activity),
    });
  },
};