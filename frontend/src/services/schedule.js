import { apiService } from './api';

class ScheduleService {
  async getEmployeeSchedule(employeeId, date) {
    try {
      const response = await apiService.get(`/schedule/employee/${employeeId}?date=${date}`);
      return response;
    } catch (error) {
      console.error('Error fetching employee schedule:', error);
      throw error;
    }
  }

  async getRoomSchedule(room, date) {
    try {
      const response = await apiService.get(`/schedule/room/${room}?date=${date}`);
      return response;
    } catch (error) {
      console.error('Error fetching room schedule:', error);
      throw error;
    }
  }

  async createScheduleItem(scheduleData) {
    try {
      const response = await apiService.post('/schedule', scheduleData);
      return response;
    } catch (error) {
      console.error('Error creating schedule item:', error);
      throw error;
    }
  }

  async updateScheduleItem(scheduleId, updateData) {
    try {
      const response = await apiService.put(`/schedule/${scheduleId}`, updateData);
      return response;
    } catch (error) {
      console.error('Error updating schedule item:', error);
      throw error;
    }
  }

  async deleteScheduleItem(scheduleId) {
    try {
      const response = await apiService.delete(`/schedule/${scheduleId}`);
      return response;
    } catch (error) {
      console.error('Error deleting schedule item:', error);
      throw error;
    }
  }
}

export const scheduleService = new ScheduleService();