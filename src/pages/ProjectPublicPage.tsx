// src/pages/ProjectPublicPage.tsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';

type Project = {
  id: number;
  title?: string;
  description?: string;
  client_name?: string;
  exact_location?: string;
  image?: string | null;
  public_id?: string;
  created_at?: string;
  owner?: number;
};

export default function ProjectPublicPage() {
  const { publicId } = useParams<{ publicId: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!publicId) {
      setError('Project id missing');
      setLoading(false);
      return;
    }
    fetchProject();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [publicId]);

  async function fetchProject() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/projects/public/${publicId}/`, { skipAuth: true });
      setProject(res.data);
    } catch (err: any) {
      setError('Project not found or public link is invalid.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyLink() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      alert('Project link copied to clipboard');
    } catch {
      prompt('Copy this link', url);
    }
  }

  if (loading) return (
    <div className="p-8 flex items-center justify-center min-h-screen">
      <div className="animate-spin w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full"></div>
    </div>
  );

  if (error) return (
    <div className="p-8">
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700">
        {error}
      </div>
    </div>
  );

  if (!project) return null;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {project.image && (
          <img src={project.image} alt={project.title} className="w-full h-64 object-cover" />
        )}

        <div className="p-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold font-serif mb-1">{project.title}</h1>
              <p className="text-slate-600">{project.exact_location || 'Location not specified'}</p>
            </div>
            <div className="text-right">
              <button
                onClick={handleCopyLink}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg"
              >
                Copy Link
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {project.client_name && (
              <div>
                <h4 className="text-sm text-slate-600">Client</h4>
                <p className="text-slate-900 font-medium">{project.client_name}</p>
              </div>
            )}

            <div>
              <h4 className="text-sm text-slate-600">Description</h4>
              <p className="text-slate-800 leading-relaxed whitespace-pre-line">{project.description || 'No description provided.'}</p>
            </div>

            <div>
              <h4 className="text-sm text-slate-600">Published</h4>
              <p className="text-slate-700">
                {project.created_at ? new Date(project.created_at).toLocaleDateString() : 'Unknown'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
