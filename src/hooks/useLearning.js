import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { roadmapsApi, topicsApi, lessonsApi, progressApi } from '../services/apiService';
import { useToast } from '../context';

export const useLearning = (roadmapId) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { addToast } = useToast();

    const [activeLessonId, setActiveLessonId] = useState(searchParams.get('lessonId'));
    const [activeLesson, setActiveLesson] = useState(null);
    const [expandedTopics, setExpandedTopics] = useState({});

    const [roadmap, setRoadmap] = useState(null);
    const [topics, setTopics] = useState([]);
    const [completedLessons, setCompletedLessons] = useState(new Set());
    const [progressStats, setProgressStats] = useState({ completed: 0, total: 0, percentage: 0 });
    const [loading, setLoading] = useState(true);
    const [completing, setCompleting] = useState(false);

    // Initial Data Fetch
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [roadmapRes, topicsRes, progressRes] = await Promise.all([
                    roadmapsApi.getById(roadmapId),
                    topicsApi.getByRoadmapId(roadmapId),
                    progressApi.getByRoadmapId(roadmapId)
                ]);

                setRoadmap(roadmapRes.data);
                setTopics(topicsRes.data);

                // Process Progress
                processProgress(progressRes.data, topicsRes.data);

                // Set default active lesson if needed
                if (!activeLessonId && topicsRes.data.length > 0) {
                    const firstTopic = topicsRes.data[0];
                    if (firstTopic.lessons && firstTopic.lessons.length > 0) {
                        handleLessonChange(firstTopic.lessons[0].id);
                    }
                }
            } catch (err) {
                console.error("Failed to load learning content", err);
                addToast('Gagal memuat konten pembelajaran', 'error');
            } finally {
                setLoading(false);
            }
        };

        if (roadmapId) fetchData();
    }, [roadmapId]);

    // Active Lesson Fetch
    useEffect(() => {
        const fetchLesson = async () => {
            if (!activeLessonId) return;
            try {
                const res = await lessonsApi.getById(activeLessonId);
                setActiveLesson(res.data);

                // Auto expand topic
                setExpandedTopics(prev => ({
                    ...prev,
                    [res.data.topicId]: true
                }));
            } catch (err) {
                console.error("Failed to load lesson", err);
                addToast('Gagal memuat pelajaran', 'error');
            }
        };

        fetchLesson();
    }, [activeLessonId]);

    const processProgress = (progressData, topicsData) => {
        const completedSet = new Set();

        if (Array.isArray(progressData)) {
            progressData.forEach(p => {
                if (p.isCompleted) completedSet.add(p.lessonId);
            });
        }

        setCompletedLessons(completedSet);

        // Calculate stats
        let totalCount = 0;
        topicsData.forEach(topic => {
            totalCount += topic.lessons?.length || 0;
        });

        const completedCount = completedSet.size;

        setProgressStats({
            completed: completedCount,
            total: totalCount,
            percentage: totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
        });
    };

    const handleLessonChange = useCallback((lessonId) => {
        setActiveLessonId(lessonId);
        setSearchParams({ lessonId });
    }, [setSearchParams]);

    const toggleTopic = useCallback((topicId) => {
        setExpandedTopics(prev => ({
            ...prev,
            [topicId]: !prev[topicId]
        }));
    }, []);

    const markComplete = async () => {
        if (!activeLessonId || completing) return;

        try {
            setCompleting(true);
            if (!completedLessons.has(parseInt(activeLessonId))) {
                await progressApi.markComplete(activeLessonId);

                setCompletedLessons(prev => {
                    const next = new Set(prev);
                    next.add(parseInt(activeLessonId));
                    return next;
                });

                // Recalculate stats locally to avoid refetch
                setProgressStats(prev => {
                    const newCompleted = prev.completed + 1;
                    return {
                        ...prev,
                        completed: newCompleted,
                        percentage: Math.round((newCompleted / prev.total) * 100)
                    };
                });

                addToast('Pelajaran selesai! 🎉', 'success');
            }
        } catch (err) {
            console.error("Failed to update progress", err);
            addToast('Gagal menyimpan progress', 'error');
        } finally {
            setCompleting(false);
        }
    };

    return {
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
    };
};
