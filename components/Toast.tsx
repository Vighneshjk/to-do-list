import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X } from 'lucide-react';

interface ToastProps {
    title: string;
    message: string;
    onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ title, message, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 10000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="fixed top-6 right-6 z-[100] w-full max-w-sm pointer-events-auto"
        >
            <div className="glass bg-[#0F1115]/90 border border-blue-500/30 p-4 rounded-2xl shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-blue-500/10 blur-xl group-hover:bg-blue-500/20 transition-colors" />

                <div className="relative z-10 flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 ring-1 ring-blue-500/50">
                        <Bell className="animate-bounce" size={24} />
                    </div>

                    <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-white mb-1">{title}</h3>
                        <p className="text-sm text-slate-400 leading-relaxed">{message}</p>
                    </div>

                    <button
                        onClick={onClose}
                        className="flex-shrink-0 p-1 hover:bg-white/10 rounded-lg transition-colors -mr-1 -mt-1 h-fit text-slate-400 hover:text-white"
                    >
                        <X size={18} />
                    </button>
                </div>

                <motion.div
                    initial={{ width: "100%" }}
                    animate={{ width: "0%" }}
                    transition={{ duration: 10, ease: "linear" }}
                    className="absolute bottom-0 left-0 h-1 bg-blue-500/50"
                />
            </div>
        </motion.div>
    );
};

export default Toast;
