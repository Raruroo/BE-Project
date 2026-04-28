import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { handleApiError } from '../utils/helpers';

export default function AIDescriptionGenerator({ onDescriptionGenerated }) {
  const [briefInfo, setBriefInfo] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedDescription, setGeneratedDescription] = useState('');

  const handleGenerateDescription = async () => {
    if (!title || !briefInfo) {
      toast.error('Masukkan nama dan informasi singkat produk');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/products/ai/generate-description', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title,
          briefInfo: briefInfo,
        }),
      });

      if (!response.ok) {
        throw new Error('Gagal generate deskripsi');
      }

      const data = await response.json();
      setGeneratedDescription(data.description);
      onDescriptionGenerated(data.description);
      toast.success('Deskripsi berhasil dibuat!');
    } catch (error) {
      toast.error('Error: ' + (error.message || 'Gagal generate deskripsi'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200 mb-6">
      <div className="flex items-start gap-2 mb-4">
        <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
        <h3 className="text-lg font-semibold text-blue-900">AI Auto-Description Generator</h3>
      </div>

      <p className="text-sm text-gray-600 mb-4">
        Masukkan informasi singkat produk, AI akan membuat deskripsi yang menarik dan profesional untuk Anda.
      </p>

      <div className="space-y-3 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nama Produk
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: iPhone 12, 128GB"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Informasi Singkat
          </label>
          <textarea
            value={briefInfo}
            onChange={(e) => setBriefInfo(e.target.value)}
            placeholder="Contoh: Mulus 95%, battery health 87%, tidak ada goresan, fullset original"
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button
          onClick={handleGenerateDescription}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          {loading ? 'Generating...' : '✨ Generate Deskripsi dengan AI'}
        </button>
      </div>

      {generatedDescription && (
        <div className="bg-white p-4 rounded-lg border border-blue-100">
          <h4 className="font-medium text-gray-900 mb-2">Deskripsi yang Dihasilkan:</h4>
          <p className="text-gray-700 text-sm leading-relaxed">{generatedDescription}</p>
          <button
            onClick={() => {
              navigator.clipboard.writeText(generatedDescription);
              toast.success('Deskripsi dicopy!');
            }}
            className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            📋 Copy Deskripsi
          </button>
        </div>
      )}
    </div>
  );
}
