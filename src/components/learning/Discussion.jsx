import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faSpinner, faUserCircle } from '@fortawesome/free-solid-svg-icons';
import { commentsApi } from '../../services/apiService';

const Discussion = ({ lessonId }) => {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchComments();
    }, [lessonId]);

    const fetchComments = async () => {
        if (!lessonId) return;
        try {
            setLoading(true);
            const res = await commentsApi.getByLessonId(lessonId);
            setComments(res.data);
        } catch (err) {
            console.error("Failed to fetch comments", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        try {
            setSubmitting(true);
            const res = await commentsApi.create({
                lessonId: parseInt(lessonId),
                content: newComment
            });
            // Prepend new comment
            setComments([res.data, ...comments]);
            setNewComment('');
        } catch (err) {
            console.error("Failed to post comment", err);
            alert('Failed to post comment. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="bg-white dark:bg-navy-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-700">
            <h3 className="font-bold text-lg mb-6 text-navy-900 dark:text-white">
                Diskusi ({comments.length})
            </h3>

            {/* Comment Form */}
            <form onSubmit={handleSubmit} className="mb-8">
                <div className="flex gap-4">
                    <div className="flex-shrink-0">
                        {/* Current User Avatar Placeholder */}
                        <div className="w-10 h-10 rounded-full bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center text-accent-600 dark:text-accent-400">
                            <FontAwesomeIcon icon={faUserCircle} className="text-xl" />
                        </div>
                    </div>
                    <div className="flex-1">
                        <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Tulis pertanyaan atau tanggapan..."
                            className="w-full p-3 rounded-xl border border-gray-200 dark:border-navy-600 bg-gray-50 dark:bg-navy-900 text-gray-800 dark:text-slate-200 focus:ring-2 focus:ring-accent-500 outline-none resize-none min-h-[100px]"
                            disabled={submitting}
                        />
                        <div className="flex justify-end mt-2">
                            <button
                                type="submit"
                                disabled={submitting || !newComment.trim()}
                                className="btn-primary flex items-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {submitting ? (
                                    <FontAwesomeIcon icon={faSpinner} spin />
                                ) : (
                                    <FontAwesomeIcon icon={faPaperPlane} />
                                )}
                                Kirim
                            </button>
                        </div>
                    </div>
                </div>
            </form>

            {/* Comments List */}
            <div className="space-y-6">
                {loading ? (
                    <div className="text-center py-8 text-gray-400">
                        <FontAwesomeIcon icon={faSpinner} spin className="mr-2" />
                        Memuat diskusi...
                    </div>
                ) : comments.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-navy-900/50 rounded-xl border border-dashed border-gray-200 dark:border-navy-700">
                        Belum ada diskusi. Jadilah yang pertama bertanya!
                    </div>
                ) : (
                    comments.map((comment) => (
                        <div key={comment.id} className="flex gap-4 group">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 rounded-full bg-navy-100 dark:bg-navy-700 flex items-center justify-center text-navy-600 dark:text-slate-300 font-bold text-sm">
                                    {comment.user?.name ? comment.user.name.charAt(0).toUpperCase() : 'U'}
                                </div>
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="font-semibold text-navy-900 dark:text-white text-sm">
                                        {comment.user?.name || 'User'}
                                    </span>
                                    <span className="text-xs text-gray-400">
                                        {formatDate(comment.createdAt)}
                                    </span>
                                </div>
                                <div className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed">
                                    {comment.content}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Discussion;
