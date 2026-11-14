import api from './client';

export const casesApi = {
  getAllCases: async () => {
    const response = await api.get('/api/cases');
    return response.data;
  },

  getCaseDetails: async (caseId) => {
    const response = await api.get(`/api/cases/${caseId}`);
    return response.data;
  },
};
