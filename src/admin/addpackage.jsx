import React, { useEffect, useState } from 'react';

export default function AddPackage() {
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Form state
  const [form, setForm] = useState({
    package_name: '',
    package_description: '',
    overview: '',
    highlight: '',
    package_price: '',
    discount_price: '',
    accommodation: '',
    meals: '',
    transportation: '',
    cost_includes: '',
    cost_excludes: '',
    map_link: '',
    package_image: '',
    trending: false,
    category_id: '',
    no_of_days: 1
  });

  const [itinerary, setItinerary] = useState([
    { title: 'Arrival', description: '' }
  ]);

  const [faqs, setFaqs] = useState([
    { question: '', answer: '' }
  ]);

  // Packages list + modal/edit state
  const [packages, setPackages] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState(null);

  // Helpers to parse simple PHP serialized strings for itinerary/faqs
  function extractItineraryFromSerialized(serialized) {
    try {
      const re = /s:\d+:"title";s:\d+:"([\s\S]*?)";s:\d+:"description";s:\d+:"([\s\S]*?)";/g;
      const items = [];
      let m;
      while ((m = re.exec(serialized)) !== null) {
        items.push({ title: m[1], description: m[2] });
      }
      return items.length ? items : null;
    } catch (err) {
      return null;
    }
  }

  function extractFaqsFromSerialized(serialized) {
    try {
      const re = /s:\d+:"question";s:\d+:"([\s\S]*?)";s:\d+:"answer";s:\d+:"([\s\S]*?)";/g;
      const items = [];
      let m;
      while ((m = re.exec(serialized)) !== null) {
        items.push({ question: m[1], answer: m[2] });
      }
      return items.length ? items : null;
    } catch (err) {
      return null;
    }
  }

  useEffect(() => {
    // Fetch categories from API (adjust endpoint as needed)
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const res = await fetch('https://ykstrip.in/user/getcategories');
        if (!res.ok) throw new Error('Failed to load categories');
        const json = await res.json();
        // API may return { status: 'success', data: [...] }
        const items = Array.isArray(json) ? json : (Array.isArray(json?.data) ? json.data : []);
        console.log('Fetched categories:', items);
        setCategories(items);
        if (items && items.length > 0 && !form.category_id) {
          setForm((f) => ({ ...f, category_id: items[0].id }));
        }
      } catch (err) {
        console.error(err);
        setCategories([]);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // Fetch packages list (function) - available to UI for refresh
  async function fetchPackages() {
    try {
      // Primary remote endpoint
      console.log('Fetching packages from remote...');
      const res = await fetch('https://ykstrip.in/user/getpackages');
      if (!res.ok) throw new Error('Failed to load packages from remote');
      const raw = await res.json();
      console.log('Raw packages response:', raw);
      const items = Array.isArray(raw) ? raw : (Array.isArray(raw?.data) ? raw.data : []);

      // If the endpoint returned category-like objects (they include `category_name`),
      // store them in categories and attempt a fallback to the local packages endpoint.
      if (items.length > 0 && items[0].hasOwnProperty('category_name')) {
        console.warn('Packages endpoint returned category-like items; assigning to categories instead.');
        setCategories(items);
        setForm((f) => ({ ...f, category_id: f.category_id || (items[0] && items[0].id) || '' }));
        // Try local fallback for packages
        try {
          console.log('Attempting fallback to http://localhost:3000/packages');
          const localRes = await fetch('https://ykstrip.in/user/getpackages');
          if (localRes.ok) {
            const localData = await localRes.json();
            setPackages(Array.isArray(localData) ? localData : []);
            return;
          }
        } catch (err) {
          console.warn('Local fallback failed', err);
        }
        setPackages([]);
        return;
      }

      if (items.length === 0) {
        // No items from remote — try local fallback
        console.log('No packages returned from remote, trying local fallback');
        try {
          const localRes = await fetch('https://ykstrip.in/user/getpackages');
          if (localRes.ok) {
            const localData = await localRes.json();
            setPackages(Array.isArray(localData) ? localData : []);
            return;
          }
        } catch (err) {
          console.warn('Local fallback failed', err);
        }
        setPackages([]);
        return;
      }

      // Otherwise treat as packages list
      setPackages(items);
    } catch (err) {
      console.error('Error loading packages', err);
      // Try a local fallback when remote fails
      try {
        const localRes = await fetch('http://localhost:3000/packages');
        if (localRes.ok) {
          const localData = await localRes.json();
          setPackages(Array.isArray(localData) ? localData : []);
          return;
        }
      } catch (fallbackErr) {
        console.warn('Local fallback failed', fallbackErr);
      }
      setPackages([]);
    }
  }

  useEffect(() => {
    fetchPackages();
  }, []);

  function updateField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  // Itinerary handlers
  function updateItineraryItem(idx, key, value) {
    setItinerary((prev) => prev.map((it, i) => i === idx ? { ...it, [key]: value } : it));
  }

  function addItineraryItem() {
    setItinerary((prev) => [...prev, { title: '', description: '' }]);
  }

  function removeItineraryItem(idx) {
    setItinerary((prev) => prev.filter((_, i) => i !== idx));
  }

  // FAQ handlers
  function updateFaqItem(idx, key, value) {
    setFaqs((prev) => prev.map((f, i) => i === idx ? { ...f, [key]: value } : f));
  }

  function addFaqItem() {
    setFaqs((prev) => [...prev, { question: '', answer: '' }]);
  }

  function removeFaqItem(idx) {
    setFaqs((prev) => prev.filter((_, i) => i !== idx));
  }

  // Submit handler
  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Basic validation
    if (!form.package_name.trim()) return setError('Package name is required');
    if (!form.package_price) return setError('Package price is required');

    const payload = {
      package_name: form.package_name,
      package_description: form.package_description,
      overview: form.overview,
      highlight: form.highlight,
      package_price: Number(form.package_price) || 0,
      discount_price: Number(form.discount_price) || 0,
      accommodation: form.accommodation,
      meals: form.meals,
      transportation: form.transportation,
      cost_includes: form.cost_includes,
      cost_excludes: form.cost_excludes,
      map_link: form.map_link,
      package_image: form.package_image,
      trending: form.trending ? 1 : 0,
      category_id: form.category_id,
      no_of_days: Number(form.no_of_days) || itinerary.length,
      itinerary: itinerary,
      faqs: faqs,
      createdAt: new Date().toISOString()
    };

    try {
      setSubmitting(true);
      let res;
      if (editingPackage && editingPackage.id) {
        // Update existing
        res = await fetch(`http://localhost:3000/packages/${editingPackage.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...payload, id: editingPackage.id })
        });
      } else {
        // Create new
        res = await fetch('http://localhost:3000/packages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }
      if (!res.ok) throw new Error('Failed to save package');
      const saved = await res.json();
      setSuccess('Package saved successfully');
      // reset form & close modal
      setForm({
        package_name: '',
        package_description: '',
        overview: '',
        highlight: '',
        package_price: '',
        discount_price: '',
        accommodation: '',
        meals: '',
        transportation: '',
        cost_includes: '',
        cost_excludes: '',
        map_link: '',
        package_image: '',
        trending: false,
        category_id: categories && categories[0] ? categories[0].id : '',
        no_of_days: 1
      });
      setItinerary([{ title: 'Arrival', description: '' }]);
      setFaqs([{ question: '', answer: '' }]);
      setEditingPackage(null);
      setIsModalOpen(false);
      // refresh packages list
      try {
        const listRes = await fetch('http://localhost:3000/packages');
        if (listRes.ok) {
          const listData = await listRes.json();
          setPackages(Array.isArray(listData) ? listData : []);
        }
      } catch (err) {
        console.error('Failed to refresh packages', err);
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to save package');
    } finally {
      setSubmitting(false);
    }
  }

  // Open add modal
  function openAddModal() {
    setEditingPackage(null);
    setForm((f) => ({ ...f, category_id: categories && categories[0] ? categories[0].id : '' }));
    setItinerary([{ title: 'Arrival', description: '' }]);
    setFaqs([{ question: '', answer: '' }]);
    setIsModalOpen(true);
  }

  // Open edit modal
  function openEditModal(pkg) {
    setEditingPackage(pkg);
    // prefill form from package
    setForm((f) => ({
      ...f,
      package_name: pkg.package_name || pkg.package_name || '',
      package_description: pkg.package_description || pkg.package_description || '',
      overview: pkg.overview || '',
      highlight: pkg.highlight || '',
      package_price: pkg.package_price || pkg.package_price || '',
      discount_price: pkg.discount_price || pkg.discount_price || '',
      accommodation: pkg.accommodation || '',
      meals: pkg.meals || '',
      transportation: pkg.transportation || '',
      cost_includes: pkg.cost_includes || '',
      cost_excludes: pkg.cost_excludes || '',
      map_link: pkg.map_link || '',
      package_image: pkg.package_image || '',
      trending: !!pkg.trending,
      category_id: pkg.category_id || pkg.category_id || (categories && categories[0] ? categories[0].id : ''),
      no_of_days: pkg.no_of_days || 1
    }));
    // set itinerary/faqs if present
    if (Array.isArray(pkg.itinerary) && pkg.itinerary.length) {
      setItinerary(pkg.itinerary);
    } else if (typeof pkg.itinerary === 'string' && pkg.itinerary.length) {
      const parsed = extractItineraryFromSerialized(pkg.itinerary);
      setItinerary(parsed || [{ title: 'Day 1', description: pkg.itinerary }]);
    } else {
      setItinerary([{ title: 'Arrival', description: '' }]);
    }

    if (Array.isArray(pkg.faqs) && pkg.faqs.length) {
      setFaqs(pkg.faqs);
    } else if (typeof pkg.faqs === 'string' && pkg.faqs.length) {
      const parsedFaqs = extractFaqsFromSerialized(pkg.faqs);
      setFaqs(parsedFaqs || [{ question: 'FAQ', answer: pkg.faqs }]);
    } else {
      setFaqs([{ question: '', answer: '' }]);
    }
    setIsModalOpen(true);
  }

  // Delete package
  async function deletePackage(id) {
    if (!confirm('Delete this package?')) return;
    try {
      const res = await fetch(`http://localhost:3000/packages/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      setPackages((p) => p.filter((x) => x.id !== id));
    } catch (err) {
      console.error('Delete error', err);
      alert('Failed to delete package');
    }
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-6xl mx-auto">
      <div className="dashboard-header flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-semibold">Packages</h2>
          <p className="text-sm text-gray-600">Manage your travel packages</p>
        </div>
        <div>
          <button onClick={openAddModal} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mr-2">+ Add Package</button>
          <button onClick={fetchPackages} className="bg-gray-200 text-gray-800 px-3 py-2 rounded">Refresh</button>
        </div>
      </div>

      <div className="mb-6">
        {packages.length === 0 ? (
          <div className="text-gray-600">No packages found.</div>
        ) : (
          <div className="space-y-3">
            {packages.map((pkg) => (
              <div key={pkg.id || pkg._id || pkg.package_name} className="border rounded p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {pkg.package_image ? (
                    <img src={pkg.package_image} alt={pkg.package_name} className="w-24 h-16 object-cover rounded" />
                  ) : (
                    <div className="w-24 h-16 bg-gray-100 flex items-center justify-center rounded text-sm text-gray-500">No Image</div>
                  )}
                  <div>
                    <h3 className="font-medium">{pkg.package_name || pkg.package_description || 'Untitled'}</h3>
                    <div className="text-sm text-gray-600">{pkg.overview ? (pkg.overview.length > 120 ? pkg.overview.slice(0, 120) + '…' : pkg.overview) : (pkg.package_description || '')}</div>
                    <div className="mt-1 text-sm text-gray-700">Price: <strong>₹{pkg.package_price ?? pkg.package_price}</strong></div>
                    {pkg.trending ? <span className="inline-block mt-1 text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">Trending</span> : null}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => openEditModal(pkg)} className="px-3 py-1 bg-yellow-500 text-white rounded">Edit</button>
                  <button onClick={async () => { await deletePackage(pkg.id || pkg._id); await fetchPackages(); }} className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal: add/edit package */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          <div className="fixed inset-0 bg-black opacity-40" onClick={() => { setIsModalOpen(false); setEditingPackage(null); }} />
          <div className="relative bg-white rounded-lg shadow-lg w-full max-w-4xl z-60 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">{editingPackage ? 'Edit Package' : 'Add Package'}</h3>
              <button onClick={() => { setIsModalOpen(false); setEditingPackage(null); }} className="text-gray-600">Close</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && <div className="text-red-600">{error}</div>}
              {success && <div className="text-green-600">{success}</div>}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium">Package Name</label>
                  <input value={form.package_name} onChange={(e) => updateField('package_name', e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium">Category</label>
                  <select value={form.category_id} onChange={(e) => updateField('category_id', e.target.value)} className="mt-1 block w-full border rounded px-3 py-2">
                    {loadingCategories ? <option>Loading...</option> : (
                      categories.length ? categories.map((c) => <option key={c.id} value={c.id}>{c.category_name || c.name || c.title || c.id}</option>) : <option value="">No categories</option>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium">Package Price</label>
                  <input type="number" value={form.package_price} onChange={(e) => updateField('package_price', e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium">Discount Price</label>
                  <input type="number" value={form.discount_price} onChange={(e) => updateField('discount_price', e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium">Short Description</label>
                <textarea value={form.package_description} onChange={(e) => updateField('package_description', e.target.value)} rows={3} className="mt-1 block w-full border rounded px-3 py-2" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium">Overview</label>
                  <textarea value={form.overview} onChange={(e) => updateField('overview', e.target.value)} rows={4} className="mt-1 block w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium">Highlights</label>
                  <textarea value={form.highlight} onChange={(e) => updateField('highlight', e.target.value)} rows={4} className="mt-1 block w-full border rounded px-3 py-2" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium">Accommodation</label>
                  <input value={form.accommodation} onChange={(e) => updateField('accommodation', e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium">Meals</label>
                  <input value={form.meals} onChange={(e) => updateField('meals', e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium">No. of Days</label>
                  <input type="number" value={form.no_of_days} onChange={(e) => updateField('no_of_days', e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium">Map Link</label>
                <input value={form.map_link} onChange={(e) => updateField('map_link', e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
              </div>

              <div>
                <label className="block text-sm font-medium">Package Image Path</label>
                <input value={form.package_image} onChange={(e) => updateField('package_image', e.target.value)} placeholder="e.g. upload/51.png or URL" className="mt-1 block w-full border rounded px-3 py-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">Itinerary</h3>
                  <button type="button" onClick={addItineraryItem} className="text-sm text-green-600">+ Add Day</button>
                </div>
                <div className="space-y-3">
                  {itinerary.map((it, idx) => (
                    <div key={idx} className="border rounded p-3">
                      <div className="flex items-center justify-between">
                        <label className="font-medium">Day {idx + 1} Title</label>
                        <button type="button" onClick={() => removeItineraryItem(idx)} className="text-sm text-red-600">Remove</button>
                      </div>
                      <input value={it.title} onChange={(e) => updateItineraryItem(idx, 'title', e.target.value)} className="mt-2 block w-full border rounded px-3 py-2" />
                      <label className="block mt-2 text-sm">Description</label>
                      <textarea value={it.description} onChange={(e) => updateItineraryItem(idx, 'description', e.target.value)} rows={3} className="mt-1 block w-full border rounded px-3 py-2" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">FAQs</h3>
                  <button type="button" onClick={addFaqItem} className="text-sm text-green-600">+ Add FAQ</button>
                </div>
                <div className="space-y-3">
                  {faqs.map((f, idx) => (
                    <div key={idx} className="border rounded p-3">
                      <div className="flex items-center justify-between">
                        <label className="font-medium">Q{idx + 1}</label>
                        <button type="button" onClick={() => removeFaqItem(idx)} className="text-sm text-red-600">Remove</button>
                      </div>
                      <input value={f.question} onChange={(e) => updateFaqItem(idx, 'question', e.target.value)} placeholder="Question" className="mt-2 block w-full border rounded px-3 py-2" />
                      <textarea value={f.answer} onChange={(e) => updateFaqItem(idx, 'answer', e.target.value)} placeholder="Answer" rows={3} className="mt-2 block w-full border rounded px-3 py-2" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <label className="inline-flex items-center">
                  <input type="checkbox" checked={form.trending} onChange={(e) => updateField('trending', e.target.checked)} className="form-checkbox" />
                  <span className="ml-2">Trending</span>
                </label>

                <button type="submit" disabled={submitting} className="ml-auto bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                  {submitting ? 'Saving...' : 'Save Package'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
