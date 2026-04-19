import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });

export const getMembers     = ()       => api.get('/members');
export const getMember      = (id)     => api.get(`/members/${id}`);
export const createMember   = (data)   => api.post('/members', data);
export const updateMember   = (id, d)  => api.put(`/members/${id}`, d);
export const deleteMember   = (id)     => api.delete(`/members/${id}`);

export const getTrainers    = ()       => api.get('/trainers');
export const createTrainer  = (data)   => api.post('/trainers', data);
export const updateTrainer  = (id, d)  => api.put(`/trainers/${id}`, d);
export const deleteTrainer  = (id)     => api.delete(`/trainers/${id}`);

export const getPlans       = ()       => api.get('/plans');
export const createPlan     = (data)   => api.post('/plans', data);
export const updatePlan     = (id, d)  => api.put(`/plans/${id}`, d);
export const deletePlan     = (id)     => api.delete(`/plans/${id}`);

export const getEnrollments  = ()      => api.get('/enrollments');
export const createEnrollment= (data)  => api.post('/enrollments', data);
export const updateEnrollment= (id, d) => api.put(`/enrollments/${id}`, d);
export const deleteEnrollment= (id)    => api.delete(`/enrollments/${id}`);

export const getPayments    = ()       => api.get('/payments');
export const createPayment  = (data)   => api.post('/payments', data);
export const deletePayment  = (id)     => api.delete(`/payments/${id}`);

export const getAttendance  = ()       => api.get('/attendance');
export const checkIn        = (data)   => api.post('/attendance/checkin', data);
export const checkOut       = (id)     => api.put(`/attendance/checkout/${id}`);
export const deleteAttendance=(id)     => api.delete(`/attendance/${id}`);

export const getEquipment   = ()       => api.get('/equipment');
export const createEquipment= (data)   => api.post('/equipment', data);
export const updateEquipment= (id, d)  => api.put(`/equipment/${id}`, d);
export const deleteEquipment= (id)     => api.delete(`/equipment/${id}`);

export const getWorkouts    = ()       => api.get('/workouts');
export const createWorkout  = (data)   => api.post('/workouts', data);
export const updateWorkout  = (id, d)  => api.put(`/workouts/${id}`, d);
export const deleteWorkout  = (id)     => api.delete(`/workouts/${id}`);

export const getDashboard   = ()       => api.get('/dashboard/stats');
