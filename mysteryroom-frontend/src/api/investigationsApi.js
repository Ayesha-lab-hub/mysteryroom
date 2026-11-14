import api from './client';

export const investigationsApi = {
  startOrResume: async (caseId) => {
    const response = await api.post(`/api/investigations/start/${caseId}`);
    return response.data;
  },

  getDashboard: async (investigationId) => {
    const response = await api.get(`/api/investigations/${investigationId}`);
    return response.data;
  },

  getMyHistory: async () => {
    const response = await api.get('/api/investigations/my');
    return response.data;
  },

  investigateLocation: async (investigationId, locationId) => {
    const response = await api.post(`/api/investigations/${investigationId}/locations/${locationId}/investigate`);
    return response.data;
  },

  getDiscoveredEvidence: async (investigationId) => {
    const response = await api.get(`/api/investigations/${investigationId}/evidence`);
    return response.data;
  },

  solvePuzzle: async (investigationId, puzzleId, answer) => {
    const response = await api.post(`/api/investigations/${investigationId}/puzzles/${puzzleId}/solve`, { answer });
    return response.data;
  },

  submitAccusation: async (investigationId, accusationData) => {
    const response = await api.post(`/api/investigations/${investigationId}/accuse`, accusationData);
    return response.data;
  },

  getResult: async (investigationId) => {
    const response = await api.get(`/api/investigations/${investigationId}/result`);
    return response.data;
  },
};
