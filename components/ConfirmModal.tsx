"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

type Props = {
  open: boolean;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

export default function ConfirmModal({
  open,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  danger = false,
  onConfirm,
  onClose
}: Props) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-modal="true"
          role="dialog"
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-black/55"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label="Close modal"
          />

          <motion.div
            className="relative w-full max-w-md rounded-2xl border border-white/10 bg-ink-900/95 p-5 shadow-soft backdrop-blur-xl"
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <div className="flex items-start gap-3">
              <div
                className={[
                  "mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl border",
                  danger
                    ? "border-red-500/30 bg-red-500/10 text-red-200"
                    : "border-white/10 bg-white/5 text-ink-100"
                ].join(" ")}
              >
                <AlertTriangle className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink-100">{title}</h3>
                <p className="mt-1 text-sm text-ink-200/70">{description}</p>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-ink-100 transition hover:bg-white/10"
              >
                {cancelText}
              </motion.button>

              <motion.button
                type="button"
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className={[
                  "rounded-2xl px-3 py-2 text-sm font-medium transition",
                  danger
                    ? "bg-red-500/20 text-red-100 hover:bg-red-500/25"
                    : "bg-accent-600/25 text-ink-100 hover:bg-accent-600/30"
                ].join(" ")}
              >
                {confirmText}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}