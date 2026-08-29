import React, { useState } from 'react';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';

export default function AdminSettings() {
  const [storeInfo, setStoreInfo] = useState({
    name: 'Veyora E-Commerce',
    email: 'admin@veyora.local',
    currency: 'INR',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="admin-page mx-auto max-w-2xl">
      <div>
        <p className="admin-kicker">System</p>
        <h1 className="admin-title">Settings</h1>
        <p className="admin-description">Configure the details that define your storefront.</p>
      </div>

      <form onSubmit={handleSubmit} className="admin-surface space-y-5 p-5 sm:p-7">
        <h3 className="admin-kicker text-[#171714]">Store settings</h3>
        <Input
          label="Store Name"
          value={storeInfo.name}
          onChange={(e) => setStoreInfo({ ...storeInfo, name: e.target.value })}
          required
        />
        <Input
          label="Support Email"
          type="email"
          value={storeInfo.email}
          onChange={(e) => setStoreInfo({ ...storeInfo, email: e.target.value })}
          required
        />
        <Select
          label="Primary Currency"
          options={[
            { label: 'Indian Rupee (₹)', value: 'INR' },
            { label: 'US Dollar ($)', value: 'USD' },
          ]}
          value={storeInfo.currency}
          onChange={(e) => setStoreInfo({ ...storeInfo, currency: e.target.value })}
          required
        />

        <div className="flex justify-end border-t border-[#e4e2dc] pt-5">
          <Button type="submit">Save Settings</Button>
        </div>
      </form>
    </div>
  );
}
