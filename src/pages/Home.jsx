import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faBookOpen,
  faLaptopCode,
  faLayerGroup
} from '@fortawesome/free-solid-svg-icons';
import { roadmapsApi } from '../services/apiService';
import { useApi } from '../hooks/useApi';

const Home = () => {
  const { data: roadmaps, loading, error } = useApi(roadmapsApi.getAll);

  // Fallback data if API is empty/fails (for demo purposes)
  const displayRoadmaps = roadmaps && roadmaps.length > 0 ? roadmaps : [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-white dark:bg-navy-900 pt-20 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-navy-900 dark:text-white">
              Arsip Belajar <span className="text-accent-500">Saya</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-slate-300 mb-10 leading-relaxed">
              "Pendidikan bukan persiapan untuk hidup. Pendidikan adalah hidup itu sendiri."
              <br />
              <span className="text-base text-gray-400 dark:text-slate-500 mt-2 block">- John Dewey</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#roadmaps"
                className="btn-primary text-lg px-8 py-3 rounded-full flex items-center justify-center gap-2 group"
              >
                Mulai Eksplorasi
                <FontAwesomeIcon icon={faArrowRight} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                to="/about"
                className="px-8 py-3 rounded-full border-2 border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 hover:border-accent-500 hover:text-accent-500 transition-all font-medium"
              >
                Tentang Kami
              </Link>
            </div>
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0 opacity-30 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-navy-500/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Roadmaps Grid Section */}
      <section id="roadmaps" className="py-20 bg-slate-50 dark:bg-navy-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 dark:text-white mb-2">Learning Paths</h2>
              <p className="text-gray-600 dark:text-slate-400">Pilih jalur yang ingin kamu kuasai</p>
            </div>
            <Link to="/roadmap" className="text-accent-500 hover:text-accent-600 font-medium flex items-center gap-2">
              Lihat Semua <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-80 rounded-2xl bg-gray-200 dark:bg-navy-700 animate-pulse"></div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500">Gagal memuat roadmap. Silakan coba lagi nanti.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayRoadmaps.map((roadmap) => (
                <div
                  key={roadmap.id}
                  className="group bg-white dark:bg-navy-900 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-navy-700 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                >
                  <div className="h-48 overflow-hidden relative bg-navy-800">
                    {roadmap.coverImage ? (
                      <img
                        src={roadmap.coverImage}
                        alt={roadmap.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-navy-100 dark:bg-navy-800">
                        <FontAwesomeIcon icon={faLayerGroup} className="text-6xl text-navy-300 dark:text-navy-600" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <span className="bg-accent-500 text-xs font-bold px-2 py-1 rounded mb-2 inline-block">ROADMAP</span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-2 group-hover:text-accent-500 transition-colors">
                      {roadmap.title}
                    </h3>
                    <p className="text-gray-600 dark:text-slate-400 text-sm mb-6 line-clamp-3 flex-1">
                      {roadmap.description || 'Pelajari materi ini langkah demi langkah.'}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-navy-800">
                      <div className="text-xs text-gray-500 dark:text-slate-500 flex items-center gap-2">
                        <FontAwesomeIcon icon={faBookOpen} />
                        <span>{roadmap._count?.topics || 0} Topik</span>
                      </div>
                      <Link
                        to={`/roadmap/${roadmap.id}/learn`}
                        className="text-sm font-semibold text-accent-500 hover:text-accent-600 flex items-center gap-1"
                      >
                        Mulai Belajar <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quick Features */}
      <section className="py-20 bg-white dark:bg-navy-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-16 h-16 bg-accent-100 dark:bg-accent-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-accent-500 text-2xl">
                <FontAwesomeIcon icon={faLaptopCode} />
              </div>
              <h3 className="text-lg font-bold text-navy-900 dark:text-white mb-2">Hands-on Practice</h3>
              <p className="text-gray-600 dark:text-slate-400 text-sm">Belajar dengan praktik langsung kodingan.</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-navy-100 dark:bg-navy-700 rounded-2xl flex items-center justify-center mx-auto mb-6 text-navy-600 dark:text-slate-200 text-2xl">
                <FontAwesomeIcon icon={faLayerGroup} />
              </div>
              <h3 className="text-lg font-bold text-navy-900 dark:text-white mb-2">Structured Path</h3>
              <p className="text-gray-600 dark:text-slate-400 text-sm">Kurikulum yang disusun rapi dari dasar.</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-green-500 text-2xl">
                <FontAwesomeIcon icon={faBookOpen} />
              </div>
              <h3 className="text-lg font-bold text-navy-900 dark:text-white mb-2">Complete Archive</h3>
              <p className="text-gray-600 dark:text-slate-400 text-sm">Akses materi selamanya, kapanpun dimanapun.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
