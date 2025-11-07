import { apiService } from './api';

class EmployeesService {
  async getAll() {
    try {
      const response = await apiService.get('/employees');
      return response;
    } catch (error) {
      console.error('Error fetching employees:', error);
      throw error;
    }
  }

  async getById(employeeId) {
    try {
      const response = await apiService.get(`/employees/${employeeId}`);
      return response;
    } catch (error) {
      console.error('Error fetching employee:', error);
      throw error;
    }
  }

  async getByRole(role) {
    try {
      const response = await apiService.get(`/employees/role/${role}`);
      return response;
    } catch (error) {
      console.error('Error fetching employees by role:', error);
      throw error;
    }
  }
}

export const employeesService = new EmployeesService();