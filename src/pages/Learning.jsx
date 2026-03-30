import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faPlayCircle,
    faCheckCircle,
    faChevronDown,
    faChevronUp,
} from '@fortawesome/free-solid-svg-icons';
import { useLearning } from '../hooks/useLearning';
import FocusLayout from '../components/layout/FocusLayout';
import LoadingSpinner from '../components/common/LoadingSpinner';
import NoteEditor from '../components/learning/NoteEditor';
import Discussion from '../components/learning/Discussion';

const Learning = () => {
    const { id: roadmapId } = useParams();
    const [activeTab, setActiveTab] = useState('description');

    const {
        roadmap,
        topics,
        activeLesson,
        activeLessonId,
        expandedTopics,
        completedLessons,
        progressStats,
        loading,
        completing,
        handleLessonChange,
        toggleTopic,
        markComplete
    } = useLearning(roadmapId);

    const getYouTubeId = (url) => {
        if (!url) return null;
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    const SidebarContent = () => (
        <div className="pb-4">
            {/* Progress Bar */}
            <div className="px-4 py-6 border-b border-gray-100 dark:border-navy-700 bg-white dark:bg-navy-800 sticky top-0 z-10">
                <div className="flex justify-between items-end mb-2">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Progress</span>
                    <span className="text-sm font-bold text-accent-500">{progressStats.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-navy-700 rounded-full h-2">
                    <div
                        className="bg-accent-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${progressStats.percentage}%` }}
                    ></div>
                </div>
                <div className="mt-2 text-xs text-center text-gray-400">
                    {progressStats.completed} / {progressStats.total} Lessons Completed
                </div>
            </div>

            {topics.map((topic) => (
                <div key={topic.id} className="border-b border-gray-100 dark:border-navy-700">
                    <button
                        onClick={() => toggleTopic(topic.id)}
                        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-navy-700 transition-colors"
                    >
                        <span className="font-semibold text-sm text-navy-900 dark:text-slate-200 line-clamp-1">
                            {topic.title}
                        </span>
                        <FontAwesomeIcon
                            icon={expandedTopics[topic.id] ? faChevronUp : faChevronDown}
                            className="text-gray-400 text-xs"
                        />
                    </button>

                    {expandedTopics[topic.id] && (
                        <div className="bg-gray-50 dark:bg-navy-900/50">
                            {topic.lessons?.map((lesson) => {
                                const isCompleted = completedLessons.has(lesson.id);
                                const isActive = activeLessonId == lesson.id;

                                return (
                                    <button
                                        key={lesson.id}
                                        onClick={() => {
                                            handleLessonChange(lesson.id);
                                            setActiveTab('description');
                                        }}
                                        className={`w-full px-4 py-3 flex items-center gap-3 text-left transition-all border-l-4 ${isActive
                                                ? 'border-accent-500 bg-accent-50 dark:bg-accent-900/10'
                                                : 'border-transparent'
                                            }`}
                                    >
                                        <div className={`flex-shrink-0 ${isCompleted ? 'text-green-500' : (isActive ? 'text-accent-500' : 'text-gray-300')}`}>
                                            <FontAwesomeIcon icon={isCompleted ? faCheckCircle : faPlayCircle} className="text-sm" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className={`text-sm font-medium line-clamp-1 ${isActive ? 'text-accent-700 dark:text-accent-400' : 'text-gray-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-slate-200'}`}>
                                                {lesson.title}
                                            </p>
                                            <span className="text-xs text-gray-400">{Math.floor(lesson.duration / 60)} mins</span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );

    if (loading) return <div className="h-screen flex items-center justify-center"><LoadingSpinner size="xl" /></div>;

    return (
        <FocusLayout
            title={roadmap?.title || "Learning"}
            sidebarContent={<SidebarContent />}
        >
            <div className="max-w-7xl mx-auto h-full flex flex-col md:flex-row gap-6">
                {/* Main Column */}
                <div className="flex-1 md:w-8/12 flex flex-col gap-6">
                    {activeLesson ? (
                        <>
                            {/* Video Player */}
                            <div className="bg-black rounded-2xl overflow-hidden shadow-2xl aspect-video relative z-10">
                                {activeLesson.videoUrl ? (
                                    <iframe
                                        src={`https://www.youtube.com/embed/${getYouTubeId(activeLesson.videoUrl)}`}
                                        className="absolute top-0 left-0 w-full h-full"
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        title={activeLesson.title}
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center bg-navy-800 text-white">
                                        <p>No video available source (404)</p>
                                    </div>
                                )}
                            </div>

                            {/* Action Bar */}
                            <div className="flex items-center justify-between bg-white dark:bg-navy-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-navy-700">
                                <h1 className="text-lg md:text-xl font-bold text-navy-900 dark:text-white line-clamp-1">
                                    {activeLesson.title}
                                </h1>
                                {completedLessons.has(parseInt(activeLessonId)) ? (
                                    <button disabled className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg text-sm font-semibold flex items-center gap-2 cursor-default">
                                        <FontAwesomeIcon icon={faCheckCircle} />
                                        Selesai
                                    </button>
                                ) : (
                                    <button
                                        onClick={markComplete}
                                        disabled={completing}
                                        className="btn-primary flex items-center gap-2 group"
                                    >
                                        {completing ? (
                                            <span className="animate-spin">⌛</span>
                                        ) : (
                                            <FontAwesomeIcon icon={faCheckCircle} className="group-hover:scale-110 transition-transform" />
                                        )}
                                        Mark as Complete
                                    </button>
                                )}
                            </div>

                            {/* Tabs Navigation */}
                            <div className="flex border-b border-gray-200 dark:border-navy-700">
                                <button
                                    onClick={() => setActiveTab('description')}
                                    className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'description'
                                            ? 'border-accent-500 text-accent-600 dark:text-accent-400'
                                            : 'border-transparent text-gray-500 hover:text-navy-900 dark:text-slate-400 dark:hover:text-slate-200'
                                        }`}
                                >
                                    Deskripsi
                                </button>
                                <button
                                    onClick={() => setActiveTab('discussion')}
                                    className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'discussion'
                                            ? 'border-accent-500 text-accent-600 dark:text-accent-400'
                                            : 'border-transparent text-gray-500 hover:text-navy-900 dark:text-slate-400 dark:hover:text-slate-200'
                                        }`}
                                >
                                    Diskusi
                                </button>
                            </div>

                            {/* Tab Content */}
                            <div className="flex-1">
                                {activeTab === 'description' ? (
                                    <div className="bg-white dark:bg-navy-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-700 prose dark:prose-invert max-w-none text-gray-600 dark:text-slate-300">
                                        <p className="leading-relaxed">
                                            Selamat datang di pelajaran ini. Tonton video dengan seksama dan catat poin penting.
                                            Gunakan fitur Notes di sebelah kanan (desktop) atau bawah (mobile) untuk mencatat.
                                        </p>
                                    </div>
                                ) : (
                                    <Discussion lessonId={activeLessonId} />
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center justify-center h-full bg-slate-50 dark:bg-navy-800 rounded-2xl border-2 border-dashed border-gray-200 dark:border-navy-700">
                            <p className="text-gray-400">Pilih pelajaran untuk memulai</p>
                        </div>
                    )}
                </div>

                {/* Right Column (Notes) */}
                <div className="md:w-4/12 flex-shrink-0">
                    <div className="sticky top-4 h-[calc(100vh-8rem)]">
                        <NoteEditor lessonId={activeLessonId} />
                    </div>
                </div>
            </div>
        </FocusLayout>
    );
};

export default Learning;
