import { useState, useEffect } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  Loader2,
  AlertCircle,
  CheckCircle2,
  X,
  Tag,
  ChevronRight,
  FolderOpen,
  Layers,
} from 'lucide-react';
import {
  getPropertyCategories,
  createPropertyCategory,
  updatePropertyCategory,
  deletePropertyCategory,
  getTypesForCategory,
  createPropertyType,
  updatePropertyType,
  deletePropertyType,
} from '../../api/propertyService';

export default function CategoriesTypes() {
  // ── State ─────────────────────────────────────────────────
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Selected category (expanded to show its types)
  const [activeCategory, setActiveCategory] = useState(null);
  const [types, setTypes] = useState([]);
  const [typesLoading, setTypesLoading] = useState(false);

  // Category modal
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null); // null = creating
  const [categoryName, setCategoryName] = useState('');
  const [categorySaving, setCategorySaving] = useState(false);

  // Type modal
  const [showTypeModal, setShowTypeModal] = useState(false);
  const [editingType, setEditingType] = useState(null);
  const [typeName, setTypeName] = useState('');
  const [typeSaving, setTypeSaving] = useState(false);

  // Delete confirmation
  const [deleteTarget, setDeleteTarget] = useState(null); // { kind: 'category'|'type', id, name }
  const [deleting, setDeleting] = useState(false);

  // ── Load categories ───────────────────────────────────────
  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getPropertyCategories();
      const data = res.data;
      setCategories(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error('Failed to load categories:', err);
      setError('Failed to load categories.');
    } finally {
      setLoading(false);
    }
  };

  // ── Load types for a category ─────────────────────────────
  const loadTypes = async (categoryId) => {
    try {
      setTypesLoading(true);
      const res = await getTypesForCategory(categoryId);
      const data = res.data;
      setTypes(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error('Failed to load types:', err);
      setTypes([]);
    } finally {
      setTypesLoading(false);
    }
  };

  const handleSelectCategory = (cat) => {
    if (activeCategory?.id === cat.id) {
      setActiveCategory(null);
      setTypes([]);
    } else {
      setActiveCategory(cat);
      loadTypes(cat.id);
    }
  };

  // ── Flash success ─────────────────────────────────────────
  const flashSuccess = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(null), 3000);
  };

  // ── Category CRUD ─────────────────────────────────────────
  const openCreateCategory = () => {
    setEditingCategory(null);
    setCategoryName('');
    setShowCategoryModal(true);
  };

  const openEditCategory = (cat) => {
    setEditingCategory(cat);
    setCategoryName(cat.name);
    setShowCategoryModal(true);
  };

  const handleSaveCategory = async () => {
    if (!categoryName.trim()) return;
    try {
      setCategorySaving(true);
      setError(null);
      if (editingCategory) {
        await updatePropertyCategory(editingCategory.id, { name: categoryName.trim() });
        flashSuccess(`Category "${categoryName.trim()}" updated.`);
      } else {
        await createPropertyCategory({ name: categoryName.trim() });
        flashSuccess(`Category "${categoryName.trim()}" created.`);
      }
      setShowCategoryModal(false);
      setCategoryName('');
      await loadCategories();
      // Refresh types if the active category was edited
      if (editingCategory && activeCategory?.id === editingCategory.id) {
        setActiveCategory({ ...activeCategory, name: categoryName.trim() });
      }
    } catch (err) {
      console.error('Failed to save category:', err);
      setError(
        err.response?.data?.name?.[0] ||
        err.response?.data?.detail ||
        'Failed to save category.'
      );
    } finally {
      setCategorySaving(false);
    }
  };

  // ── Type CRUD ─────────────────────────────────────────────
  const openCreateType = () => {
    setEditingType(null);
    setTypeName('');
    setShowTypeModal(true);
  };

  const openEditType = (t) => {
    setEditingType(t);
    setTypeName(t.name);
    setShowTypeModal(true);
  };

  const handleSaveType = async () => {
    if (!typeName.trim() || !activeCategory) return;
    try {
      setTypeSaving(true);
      setError(null);
      if (editingType) {
        await updatePropertyType(editingType.id, {
          name: typeName.trim(),
          category: activeCategory.id,
        });
        flashSuccess(`Type "${typeName.trim()}" updated.`);
      } else {
        await createPropertyType({
          name: typeName.trim(),
          category: activeCategory.id,
        });
        flashSuccess(`Type "${typeName.trim()}" created.`);
      }
      setShowTypeModal(false);
      setTypeName('');
      await loadTypes(activeCategory.id);
    } catch (err) {
      console.error('Failed to save type:', err);
      setError(
        err.response?.data?.name?.[0] ||
        err.response?.data?.detail ||
        'Failed to save type.'
      );
    } finally {
      setTypeSaving(false);
    }
  };

  // ── Delete ────────────────────────────────────────────────
  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      setError(null);
      if (deleteTarget.kind === 'category') {
        await deletePropertyCategory(deleteTarget.id);
        flashSuccess(`Category "${deleteTarget.name}" deleted.`);
        if (activeCategory?.id === deleteTarget.id) {
          setActiveCategory(null);
          setTypes([]);
        }
        await loadCategories();
      } else {
        await deletePropertyType(deleteTarget.id);
        flashSuccess(`Type "${deleteTarget.name}" deleted.`);
        await loadTypes(activeCategory.id);
      }
      setDeleteTarget(null);
    } catch (err) {
      console.error('Failed to delete:', err);
      setError(err.response?.data?.detail || 'Failed to delete. It may be in use by properties.');
    } finally {
      setDeleting(false);
    }
  };

  // ── Render ────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Categories & Types</h2>
          <p className="text-slate-500 mt-1">
            Manage property categories and their associated types.
          </p>
        </div>
        <button
          onClick={openCreateCategory}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Add Category
        </button>
      </div>

      {/* Status Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3 text-red-700">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">{error}</p>
          <button onClick={() => setError(null)} className="ml-auto">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      {success && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3 text-emerald-700">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">{success}</p>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary-600 mb-3" />
          <p className="text-sm text-slate-500">Loading categories...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && categories.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <FolderOpen className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">No categories yet</h3>
          <p className="text-sm text-slate-500 mb-4">Create your first property category to get started.</p>
          <button
            onClick={openCreateCategory}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Category
          </button>
        </div>
      )}

      {/* Categories & Types Grid */}
      {!loading && categories.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Category list */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">
                  Categories ({categories.length})
                </h3>
              </div>
              <div className="divide-y divide-slate-100">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => handleSelectCategory(cat)}
                    className={`flex items-center justify-between px-5 py-3.5 cursor-pointer transition-colors group ${
                      activeCategory?.id === cat.id
                        ? 'bg-primary-50 border-l-4 border-l-primary-600'
                        : 'hover:bg-slate-50 border-l-4 border-l-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          activeCategory?.id === cat.id
                            ? 'bg-primary-100 text-primary-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <Tag className="w-4 h-4" />
                      </div>
                      <span
                        className={`font-medium text-sm ${
                          activeCategory?.id === cat.id
                            ? 'text-primary-900'
                            : 'text-slate-700'
                        }`}
                      >
                        {cat.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditCategory(cat);
                        }}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        title="Edit"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteTarget({ kind: 'category', id: cat.id, name: cat.name });
                        }}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform ${
                          activeCategory?.id === cat.id
                            ? 'rotate-90 text-primary-600'
                            : 'text-slate-300'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Types panel */}
          <div className="lg:col-span-2">
            {!activeCategory ? (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center py-20 text-center">
                <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <Layers className="w-7 h-7 text-slate-400" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  Select a category
                </h3>
                <p className="text-sm text-slate-500">
                  Click on a category to view and manage its types.
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                {/* Types header */}
                <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">
                      Types in "{activeCategory.name}"
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {types.length} type{types.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <button
                    onClick={openCreateType}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-600 text-white text-sm rounded-lg font-medium hover:bg-primary-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add Type
                  </button>
                </div>

                {/* Types loading */}
                {typesLoading && (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-6 h-6 animate-spin text-primary-600" />
                  </div>
                )}

                {/* Types empty */}
                {!typesLoading && types.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Layers className="w-10 h-10 text-slate-300 mb-3" />
                    <p className="text-sm text-slate-500 mb-3">
                      No types in this category yet.
                    </p>
                    <button
                      onClick={openCreateType}
                      className="text-sm font-medium text-primary-600 hover:text-primary-700"
                    >
                      + Add the first type
                    </button>
                  </div>
                )}

                {/* Types list */}
                {!typesLoading && types.length > 0 && (
                  <div className="divide-y divide-slate-100">
                    {types.map((t) => (
                      <div
                        key={t.id}
                        className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary-400" />
                          <span className="text-sm font-medium text-slate-700">
                            {t.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => openEditType(t)}
                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              setDeleteTarget({ kind: 'type', id: t.id, name: t.name })
                            }
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Category Modal ──────────────────────────────────── */}
      {showCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full mx-4 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {editingCategory ? 'Edit Category' : 'New Category'}
              </h3>
              <button
                onClick={() => setShowCategoryModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Category Name
              </label>
              <input
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="e.g. Residential"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleSaveCategory()}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
              />
            </div>
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowCategoryModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCategory}
                disabled={!categoryName.trim() || categorySaving}
                className="px-5 py-2 text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors disabled:opacity-60 flex items-center gap-2"
              >
                {categorySaving && <Loader2 className="w-4 h-4 animate-spin" />}
                {editingCategory ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Type Modal ──────────────────────────────────────── */}
      {showTypeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full mx-4 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {editingType ? 'Edit Type' : 'New Type'}
              </h3>
              <button
                onClick={() => setShowTypeModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-xs text-slate-500 mb-4">
                Adding type under: <span className="font-bold text-slate-700">{activeCategory?.name}</span>
              </p>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Type Name
              </label>
              <input
                type="text"
                value={typeName}
                onChange={(e) => setTypeName(e.target.value)}
                placeholder="e.g. Apartment"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleSaveType()}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
              />
            </div>
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowTypeModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveType}
                disabled={!typeName.trim() || typeSaving}
                className="px-5 py-2 text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors disabled:opacity-60 flex items-center gap-2"
              >
                {typeSaving && <Loader2 className="w-4 h-4 animate-spin" />}
                {editingType ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirmation Modal ───────────────────────── */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full mx-4 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Delete {deleteTarget.kind === 'category' ? 'Category' : 'Type'}
                </h3>
                <p className="text-sm text-slate-500">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-6">
              Are you sure you want to delete{' '}
              <span className="font-bold">"{deleteTarget.name}"</span>?
              {deleteTarget.kind === 'category' &&
                ' This will also remove all associated types.'}
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors disabled:opacity-70 flex items-center gap-2"
              >
                {deleting && <Loader2 className="w-4 h-4 animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
