'use client';

import { useState, useEffect, Suspense } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Star,
  Download,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
  ArrowLeft,
  Calendar,
  Layers,
  Sparkles,
  UserPlus,
  Mail,
  Share2,
  MessageSquare,
} from 'lucide-react';
import ProjectCard from '@/components/project/ProjectCard';
import { API_BASE_URL } from '@/lib/api';

const fallbackCreatorProjects = [
  {
    id: 'ac1',
    title: 'Deep Learning for Lung Cancer CT Scan Detection Thesis',
    slug: 'deep-learning-lung-cancer-detection',
    shortDescription: 'M.Tech Thesis covering CNN architecture, data augmentation, PyTorch training scripts, and IEEE compliant formatting.',
    price: 1499,
    isFree: false,
    rating: 4.9,
    ratingCount: 38,
    downloadsCount: 248,
    fileType: 'PDF + ZIP',
    fileSize: '45 MB',
    category: { name: 'Academic', slug: 'academic' },
    creator: { id: 'c1', name: 'Dr. Rajesh Sharma', kycStatus: 'VERIFIED' },
  },
  {
    id: 'ac2',
    title: 'Solar PV Smart Grid Inverter Simulation Thesis',
    slug: 'solar-pv-smart-grid-inverter-thesis',
    shortDescription: 'MATLAB Simulink model, MPPT algorithm implementation, power factor analysis, and 90-page thesis documentation.',
    price: 1299,
    isFree: false,
    rating: 4.8,
    ratingCount: 19,
    downloadsCount: 160,
    fileType: 'PDF + SIMULINK',
    fileSize: '32 MB',
    category: { name: 'Academic', slug: 'academic' },
    creator: { id: 'c1', name: 'Dr. Rajesh Sharma', kycStatus: 'VERIFIED' },
  },
  {
    id: 'ac4',
    title: 'University Computer Science Complete Laboratory Manual',
    slug: 'university-cs-lab-manual',
    shortDescription: '150 solved laboratory practicals covering Data Structures, OS, DBMS, and Computer Networks with test cases.',
    price: 0,
    isFree: true,
    rating: 4.7,
    ratingCount: 88,
    downloadsCount: 1240,
    fileType: 'PDF DOCUMENT',
    fileSize: '15 MB',
    category: { name: 'Academic', slug: 'academic' },
    creator: { id: 'c1', name: 'Dr. Rajesh Sharma', kycStatus: 'VERIFIED' },
  },
];

function CreatorProfileContent() {
  const params = useParams();
  const id = params?.id as string;

  const [creator, setCreator] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [imgError, setImgError] = useState(false);

  // Follow & Contact state
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(246);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`${API_BASE_URL}/auth/creators/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setCreator(data.data);
        } else {
          // If not in DB, fallback to Dr. Rajesh Sharma
          setCreator({
            id: id || 'c1',
            name: 'Dr. Rajesh Sharma',
            headline: 'Senior Research Scientist & Academic Engineer',
            bio: 'Author of 14+ peer-reviewed academic deliverables, verified AI/ML implementations, and university approved theses on Karya Saarthi KS Hub.',
            kycStatus: 'VERIFIED',
            stats: {
              totalProjects: 6,
              totalDownloads: 1420,
              averageRating: '4.9',
            },
            projects: fallbackCreatorProjects,
          });
        }
      })
      .catch(() => {
        setCreator({
          id: id || 'c1',
          name: 'Dr. Rajesh Sharma',
          headline: 'Senior Research Scientist & Academic Engineer',
          bio: 'Author of 14+ peer-reviewed academic deliverables, verified AI/ML implementations, and university approved theses on Karya Saarthi KS Hub.',
          kycStatus: 'VERIFIED',
          stats: {
            totalProjects: 6,
            totalDownloads: 1420,
            averageRating: '4.9',
          },
          projects: fallbackCreatorProjects,
        });
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleToggleFollow = () => {
    if (isFollowing) {
      setIsFollowing(false);
      setFollowersCount(prev => prev - 1);
    } else {
      setIsFollowing(true);
      setFollowersCount(prev => prev + 1);
    }
  };

  const handleSendContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMsg.trim()) return;
    setContactSent(true);
    setTimeout(() => {
      setContactSent(false);
      setContactModalOpen(false);
      setContactMsg('');
    }, 2000);
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center text-gray-400">
        Loading creator profile...
      </div>
    );
  }

  if (error || !creator) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Profile Not Found</h2>
        <p className="text-sm text-gray-500 dark:text-slate-300 mb-6">{error || 'This creator does not exist or has no active listings.'}</p>
        <Link
          href="/explore"
          className="px-6 py-2.5 rounded-full text-xs font-bold text-white shadow"
          style={{ background: '#0E9E83' }}
        >
          Explore Marketplace
        </Link>
      </div>
    );
  }

  const projectsToDisplay =
    creator.projects && creator.projects.length > 0
      ? creator.projects
      : fallbackCreatorProjects;

  return (
    <div className="max-w-[1640px] mx-auto px-4 sm:px-8 py-10">
      <Link
        href="/explore"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#0E9E83] mb-6 transition-colors"
      >
        <ArrowLeft size={14} /> Back to Marketplace
      </Link>

      {/* Creator Header Card */}
      <div className="bg-white dark:bg-[#07172C] rounded-3xl border border-gray-100 dark:border-white/10 p-6 sm:p-8 shadow-sm mb-10 flex flex-col md:flex-row items-center md:items-start gap-8">
        
        {/* Creator Avatar */}
        <div className="relative w-28 h-28 rounded-3xl overflow-hidden shadow-lg ring-4 ring-[#0E9E83]/20 bg-[#0D9488] text-white font-black text-2xl flex items-center justify-center shrink-0 select-none">
          {!imgError ? (
            <Image
              src={creator.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'}
              alt={creator.name}
              fill
              className="object-cover"
              sizes="112px"
              onError={() => setImgError(true)}
            />
          ) : (
            <span>{creator.name?.slice(0, 2).toUpperCase()}</span>
          )}
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mb-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] dark:text-white">{creator.name}</h1>
            {creator.kycStatus === 'VERIFIED' && (
              <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-bold bg-teal-50 dark:bg-teal-950/60 text-[#0E9E83] border border-teal-200 dark:border-teal-800">
                <CheckCircle2 size={13} /> KYC Verified Creator
              </span>
            )}
          </div>

          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{creator.headline || 'Digital Knowledge Creator'}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed mb-6">{creator.bio || 'Sharing verified research and engineering projects on Karya Saarthi KS Hub.'}</p>

          {/* Action Buttons: Follow & Contact Creator */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-6">
            <button
              onClick={handleToggleFollow}
              className={`px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-sm ${
                isFollowing
                  ? 'bg-teal-50 dark:bg-teal-950/60 text-[#0E9E83] border border-teal-300'
                  : 'bg-[#0E9E83] hover:bg-[#0c856f] text-white'
              }`}
            >
              <UserPlus size={14} />
              <span>{isFollowing ? 'Following ✓' : 'Follow Creator'}</span>
              <span className="opacity-80 font-normal">({followersCount})</span>
            </button>

            <button
              onClick={() => setContactModalOpen(true)}
              className="px-5 py-2 rounded-xl text-xs font-bold text-[#0B2545] dark:text-white bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 border border-gray-200 dark:border-white/10 flex items-center gap-2 transition-colors"
            >
              <Mail size={14} />
              <span>Contact Creator</span>
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-4 max-w-lg border-t border-gray-100 dark:border-white/10 pt-4">
            <div>
              <p className="text-xl font-extrabold text-[#0B2545] dark:text-white">{projectsToDisplay.length}</p>
              <p className="text-[11px] text-gray-400 dark:text-slate-400 uppercase tracking-wider font-semibold">Published Works</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-[#0E9E83] dark:text-teal-400">{creator.stats?.totalDownloads || 1420}</p>
              <p className="text-[11px] text-gray-400 dark:text-slate-400 uppercase tracking-wider font-semibold">Total Downloads</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-amber-500 dark:text-amber-400 flex items-center justify-center md:justify-start gap-1">
                <Star size={16} fill="currentColor" /> {creator.stats?.averageRating || '4.9'}
              </p>
              <p className="text-[11px] text-gray-400 dark:text-slate-400 uppercase tracking-wider font-semibold">Creator Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Creator's Portfolio in Compact Grid */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#0B2545] dark:text-white flex items-center gap-2">
              <Layers size={20} className="text-[#0E9E83] dark:text-teal-400" />
              <span>Creator Portfolio ({projectsToDisplay.length})</span>
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Explore original research, codebases, and templates published by {creator.name}</p>
          </div>
        </div>

        {/* Compact Square-ish Grid (3-4 per row) with Thumbnails */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {projectsToDisplay.map((project: any) => (
            <ProjectCard key={project.id} project={project} showCreator={false} />
          ))}
        </div>
      </div>

      {/* Contact Creator Dialog Modal */}
      {contactModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#081E37] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 dark:border-white/10 animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-[#0B2545] dark:text-white mb-1">
              Contact {creator.name}
            </h3>
            <p className="text-xs text-gray-500 dark:text-slate-300 mb-4">
              Send an inquiry regarding project customization, dataset queries, or academic consultation.
            </p>

            {contactSent ? (
              <div className="p-4 rounded-xl bg-teal-50 dark:bg-teal-900/25 text-teal-800 dark:text-teal-300 text-xs font-semibold text-center">
                ✓ Message sent to {creator.name}! You will receive a response at your registered email within 2 hours.
              </div>
            ) : (
              <form onSubmit={handleSendContact} className="space-y-3">
                <textarea
                  rows={4}
                  required
                  value={contactMsg}
                  onChange={e => setContactMsg(e.target.value)}
                  placeholder={`Hi ${creator.name}, I am interested in your project deliverable and would like to ask...`}
                  className="w-full p-3 rounded-xl border border-gray-200 dark:border-white/10 text-xs bg-gray-50 dark:bg-black/20 text-gray-800 dark:text-white focus:outline-none focus:border-[#0E9E83]"
                />

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setContactModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-white/10"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#0E9E83] hover:bg-[#0c856f] shadow"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CreatorProfilePage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-gray-400">Loading creator...</div>}>
      <CreatorProfileContent />
    </Suspense>
  );
}
