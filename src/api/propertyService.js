import api from './axiosInstance';

// ─── Properties ───────────────────────────────────────────────

// GET all properties (supports: search, type, filter_type, category_id, type_id, ordering, page)
export const getProperties = (params = {}) => {
  return api.get('properties/', { params });
};

// GET single property
export const getProperty = (id) => {
  return api.get(`properties/${id}/`);
};

// CREATE property (FormData for image uploads)
export const createProperty = (data) => {
  return api.post('properties/', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// UPDATE property (full update)
export const updateProperty = (id, data) => {
  return api.put(`properties/${id}/`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// PATCH property (partial update)
export const patchProperty = (id, data) => {
  return api.patch(`properties/${id}/`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// DELETE property
export const deleteProperty = (id) => {
  return api.delete(`properties/${id}/`);
};

// DELETE property image (custom action)
export const deletePropertyImage = (propertyId, imageId) => {
  return api.delete(`properties/${propertyId}/delete_image/`, {
    data: { image_id: imageId },
  });
};

// ─── Property Categories ──────────────────────────────────────

// GET all categories
export const getPropertyCategories = () => {
  return api.get('categories/');
};

// GET single category
export const getPropertyCategory = (id) => {
  return api.get(`categories/${id}/`);
};

// CREATE category
export const createPropertyCategory = (data) => {
  return api.post('categories/', data);
};

// UPDATE category
export const updatePropertyCategory = (id, data) => {
  return api.put(`categories/${id}/`, data);
};

// DELETE category
export const deletePropertyCategory = (id) => {
  return api.delete(`categories/${id}/`);
};

// GET types for a specific category (custom action)
export const getTypesForCategory = (categoryId) => {
  return api.get(`categories/${categoryId}/types/`);
};

// ─── Property Types ───────────────────────────────────────────

// GET all types
export const getPropertyTypes = () => {
  return api.get('types/');
};

// GET single type
export const getPropertyType = (id) => {
  return api.get(`types/${id}/`);
};

// CREATE type
export const createPropertyType = (data) => {
  return api.post('types/', data);
};

// UPDATE type
export const updatePropertyType = (id, data) => {
  return api.put(`types/${id}/`, data);
};

// DELETE type
export const deletePropertyType = (id) => {
  return api.delete(`types/${id}/`);
};