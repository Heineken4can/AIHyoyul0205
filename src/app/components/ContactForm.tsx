import React, { useState } from 'react';
import { X, Send, CheckCircle } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import Button from './Button';

interface ContactFormProps {
    isOpen: boolean;
    onClose: () => void;
}

const ContactForm = ({ isOpen, onClose }: ContactFormProps) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            await addDoc(collection(db, 'contacts'), {
                ...formData,
                createdAt: new Date()
            });
            setIsSubmitted(true);
            setFormData({ name: '', email: '', message: '' });
        } catch (err) {
            setError('제출 중 오류가 발생했습니다. 다시 시도해주세요.');
            console.error('Contact form error:', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        setIsSubmitted(false);
        setError('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300"
            onClick={handleClose}
        >
            <div
                className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300"
                onClick={e => e.stopPropagation()}
            >
                <button
                    className="absolute top-4 right-4 z-20 p-2 bg-black/50 rounded-full text-white hover:text-[#00FFD1] transition-colors"
                    onClick={handleClose}
                >
                    <X size={24} />
                </button>

                <div className="p-8">
                    {isSubmitted ? (
                        <div className="text-center py-8">
                            <div className="mb-6 text-[#00FFD1]">
                                <CheckCircle size={64} className="mx-auto" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-white">신청이 완료되었습니다!</h3>
                            <p className="text-zinc-400 mb-8">
                                빠른 시일 내에 연락드리겠습니다.<br />
                                관심 가져주셔서 감사합니다.
                            </p>
                            <Button variant="primary" onClick={handleClose}>
                                닫기
                            </Button>
                        </div>
                    ) : (
                        <>
                            <div className="text-center mb-8">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00FFD1]/30 bg-[#00FFD1]/10 mb-4">
                                    <span className="w-2 h-2 rounded-full bg-[#00FFD1]" />
                                    <span className="text-xs text-[#00FFD1] uppercase tracking-widest font-bold">Coffee Chat</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-2 text-white">무료 상담 신청</h3>
                                <p className="text-zinc-400 text-sm">
                                    AI 기술 도입이나 프로젝트 협업에 대해 궁금한 점이 있으신가요?
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">이름</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 focus:outline-none focus:border-[#00FFD1] text-white transition-colors"
                                        placeholder="홍길동"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">이메일</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 focus:outline-none focus:border-[#00FFD1] text-white transition-colors"
                                        placeholder="example@email.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">문의 내용</label>
                                    <textarea
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 focus:outline-none focus:border-[#00FFD1] text-white transition-colors h-32 resize-none"
                                        placeholder="프로젝트나 협업에 대해 자유롭게 말씀해주세요."
                                    />
                                </div>

                                {error && <p className="text-red-500 text-sm">{error}</p>}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-[#00FFD1] text-black font-bold py-4 rounded-lg hover:bg-[#00cca7] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        '제출 중...'
                                    ) : (
                                        <>
                                            신청하기 <Send size={18} />
                                        </>
                                    )}
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ContactForm;
