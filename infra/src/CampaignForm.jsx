import React, { useState, useEffect } from 'react';
import './CampaignForm.css';

const API_BASE_URL = 'http://localhost:8000';
const API_KEY = 'sk_' + Math.random().toString(36).substring(2, 18);

const initialForm = {
  Name: '',
  Description: '',
  StartDate: '',
  EndDate: '',
  DiscountType: '',
  DiscountValue: '',
  Status: '',
};

function CampaignForm() {
  const [form, setForm] = useState(initialForm);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE_URL}/api/campaigns`, {
        headers: { 'x-api-key': API_KEY },
      });
      const data = await res.json();
      setCampaigns(data);
    } catch (err) {
      setError('Failed to fetch campaigns');
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE_URL}/api/campaigns`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_KEY,
        },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to create campaign');
      setForm(initialForm);
      fetchCampaigns();
    } catch (err) {
      setError('Failed to create campaign');
    }
    setLoading(false);
  };

  return (
    <div className="campaign-form-container">
      <form className="campaign-form" onSubmit={handleSubmit}>
        <h2>Create Campaign</h2>
        <input name="Name" placeholder="Name" value={form.Name} onChange={handleChange} required />
        <textarea name="Description" placeholder="Description" value={form.Description} onChange={handleChange} required />
        <input type="date" name="StartDate" value={form.StartDate} onChange={handleChange} required />
        <input type="date" name="EndDate" value={form.EndDate} onChange={handleChange} required />
        <select name="DiscountType" value={form.DiscountType} onChange={handleChange} required>
          <option value="">Discount Type</option>
          <option value="percentage">Percentage</option>
          <option value="fixed">Fixed Amount</option>
        </select>
        <input name="DiscountValue" placeholder="Discount Value" value={form.DiscountValue} onChange={handleChange} required />
        <select name="Status" value={form.Status} onChange={handleChange} required>
          <option value="">Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button type="submit" disabled={loading}>Create Campaign</button>
        {error && <p className="error">{error}</p>}
      </form>
      <div className="campaign-list">
        <h2>All Campaigns</h2>
        {loading ? <p>Loading...</p> : (
          <ul>
            {campaigns.map((c) => (
              <li key={c.Name}>
                <strong>{c.Name}</strong> ({c.Status})<br />
                {c.Description}<br />
                {c.StartDate} - {c.EndDate}<br />
                {c.DiscountType}: {c.DiscountValue}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default CampaignForm;
