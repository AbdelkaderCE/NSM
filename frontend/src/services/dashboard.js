import { apiService } from './api';

class DashboardService {
  async getAdminStats() {
    try {
      const response = await apiService.get('/dashboard/admin');
      return response;
    } catch (error) {
      console.error('Error fetching admin stats:', error);
      throw error;
    }
  }

  async getEmployeeStats(employeeId) {
    try {
      const response = await apiService.get(`/dashboard/employee/${employeeId}`);
      return response;
    } catch (error) {
      console.error('Error fetching employee stats:', error);
      throw error;
    }
  }

  async getParentStats(parentId) {
    try {
      const response = await apiService.get(`/dashboard/parent/${parentId}`);
      return response;
    } catch (error) {
      console.error('Error fetching parent stats:', error);
      throw error;
    }
  }

  async getRecentActivities() {
    try {
      const response = await apiService.get('/dashboard/recent-activities');
      return response;
    } catch (error) {
      console.error('Error fetching recent activities:', error);
      throw error;
    }
  }

  async getUpcomingEvents() {
    try {
      const response = await apiService.get('/dashboard/upcoming-events');
      return response;
    } catch (error) {
      console.error('Error fetching upcoming events:', error);
      throw error;
    }
  }

  async getFinancialData(period = 'month') {
    try {
      const response = await apiService.get(`/dashboard/financial?period=${period}`);
      return response;
    } catch (error) {
      console.error('Error fetching financial data:', error);
      throw error;
    }
  }
}

export const dashboardService = new DashboardService();