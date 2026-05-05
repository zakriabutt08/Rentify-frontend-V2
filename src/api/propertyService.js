import api from './axiosInstance';

// GET all properties
export const getProperties = (params = {}) => {
  return api.get('properties/', { params });
};

// GET single property
export const getProperty = (id) => {
  return api.get(`properties/${id}/`);
};

// CREATE property
export const createProperty = (data) => {
  return api.post('properties/', data);
};

// UPDATE property
export const updateProperty = (id, data) => {
  return api.put(`properties/${id}/`, data);
};

// DELETE property
export const deleteProperty = (id) => {
  return api.delete(`properties/${id}/`);
};

// DELETE property image
export const deletePropertyImage = (propertyId, imageId) => {
  return api.delete(`properties/${propertyId}/delete_image/`, {
    data: { image_id: imageId }
  });
};