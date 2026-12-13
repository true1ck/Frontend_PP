/** Shown only in BLOG_PREVIEW builds, so a reviewer never mistakes a draft for a live page. */
export default function PreviewBanner({ detail }: { detail?: string }) {
    return (
        <div
            role="status"
            className="fixed bottom-4 left-1/2 z-[70] -translate-x-1/2 rounded-full border border-[rgb(217_119_6/0.5)] bg-[var(--surface-solid)] px-5 py-2.5 text-center text-xs font-semibold text-body shadow-lg"
        >
            Draft preview: not published. {detail}
        </div>
    );
}
