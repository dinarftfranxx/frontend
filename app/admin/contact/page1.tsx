'use client';

import { useEffect, useState } from 'react';
import { Contact } from '@/type/contactDinar';
import { fetcher } from '@/lib/fetcherContact';

// Pastikan tipe Contact sesuai dengan respons backend
export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetcher<Contact[]>('http://localhost:3000/api/contacts')
      .then((data) => {
        console.log('API Response:', data); // Debugging
        setContacts(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error('Error fetching contacts:', err);
        setContacts([]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Daftar Pesan Contact Us</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-gray-700">
          <thead>
            <tr className="bg-gray-100 text-left uppercase text-xs tracking-wider">
              <th className="px-6 py-3 border-b border-gray-200">No</th>
              <th className="px-6 py-3 border-b border-gray-200">Nama</th>
              <th className="px-6 py-3 border-b border-gray-200">Email</th>
              <th className="px-6 py-3 border-b border-gray-200">Subjek</th>
              <th className="px-6 py-3 border-b border-gray-200">Pesan</th>
              <th className="px-6 py-3 border-b border-gray-200">Tanggal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {Array.isArray(contacts) && contacts.length > 0 ? (
              contacts.map((contact, index) => (
                <tr key={contact.id} className="hover:bg-gray-50 transition duration-150">
                  <td className="px-6 py-4 whitespace-nowrap">{index + 1}</td>
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{contact.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{contact.email}</td>
                  <td className="px-6 py-4">{contact.subject}</td>
                  <td className="px-6 py-4">{contact.message}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {contact.createdAt
                      ? typeof contact.createdAt === 'string'
                        ? new Date(contact.createdAt).toLocaleString('id-ID')
                        : new Date(contact.createdAt._seconds * 1000).toLocaleString('id-ID')
                      : 'Tanggal tidak tersedia'}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                  Tidak ada data kontak
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
