import React, { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSave, faSpinner, faCheck } from '@fortawesome/free-solid-svg-icons';
import { notesApi } from '../../services/apiService';

const NoteEditor = ({ lessonId }) => {
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [lastSaved, setLastSaved] = useState(null);
    const [noteId, setNoteId] = useState(null);
    const timeoutRef = useRef(null);

    // Fetch note when lessonId changes
    useEffect(() => {
        const fetchNote = async () => {
            if (!lessonId) return;
            try {
                setLoading(true);
                const res = await notesApi.getByLessonId(lessonId);
                if (res.data && res.data.length > 0) {
                    // Assuming user has one note per lesson for now
                    // If the API returns an array of notes, take the first one
                    const note = res.data[0];
                    setContent(note.content);
                    setNoteId(note.id);
                    setLastSaved(new Date(note.updatedAt));
                } else {
                    setContent('');
                    setNoteId(null);
                    setLastSaved(null);
                }
            } catch (err) {
                console.error("Failed to fetch note", err);
            } finally {
                setLoading(false);
            }
        };

        fetchNote();
    }, [lessonId]);

    // Handle auto-save
    useEffect(() => {
        if (!lessonId) return;

        // Clear previous timeout
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        // Set new timeout for auto-save (1 second debounce)
        if (content) {
            timeoutRef.current = setTimeout(async () => {
                await saveNote();
            }, 1000);
        }

        return () => clearTimeout(timeoutRef.current);
    }, [content, lessonId]);

    const saveNote = async () => {
        if (!content.trim()) return;

        try {
            setSaving(true);
            if (noteId) {
                await notesApi.update(noteId, { content });
            } else {
                const res = await notesApi.create({ lessonId: parseInt(lessonId), content });
                setNoteId(res.data.id);
            }
            setLastSaved(new Date());
        } catch (err) {
            console.error("Failed to save note", err);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-white dark:bg-navy-800 rounded-2xl shadow-sm border border-gray-100 dark:border-navy-700 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-navy-700 bg-gray-50 dark:bg-navy-900/50">
                <h3 className="font-semibold text-navy-900 dark:text-white text-sm">
                    Catatan Pribadi
                </h3>
                <div className="text-xs text-gray-500 flex items-center gap-2">
                    {saving ? (
                        <span className="text-accent-500 flex items-center gap-1">
                            <FontAwesomeIcon icon={faSpinner} spin /> Saving...
                        </span>
                    ) : lastSaved ? (
                        <span className="text-green-500 flex items-center gap-1">
                            <FontAwesomeIcon icon={faCheck} /> Saved {lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    ) : (
                        <span>Not saved</span>
                    )}
                </div>
            </div>

            <div className="flex-1 p-0 relative">
                {loading ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-navy-800/50 z-10">
                        <FontAwesomeIcon icon={faSpinner} spin className="text-accent-500" />
                    </div>
                ) : null}
                <textarea
                    className="w-full h-full p-4 resize-none bg-transparent border-none focus:ring-0 text-gray-700 dark:text-slate-300 placeholder-gray-400 text-sm leading-relaxed"
                    placeholder="Tulis catatan penting di sini... (Support Markdown)"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    disabled={loading}
                />
            </div>

            <div className="px-4 py-2 bg-gray-50 dark:bg-navy-900/50 border-t border-gray-100 dark:border-navy-700 text-xs text-gray-400 text-center">
                Markdown Supported
            </div>
        </div>
    );
};

export default NoteEditor;
