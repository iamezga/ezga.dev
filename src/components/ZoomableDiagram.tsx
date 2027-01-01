import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export interface ZoomDiagramLabels {
    expand: string;
    zoomReset: string;
    zoomHint: string;
    closeDialog: string;
}

const ZOOM_MIN = 0.5;
const ZOOM_MAX = 1.75;
const ZOOM_STEP = 0.25;
const BASE_WIDTH_MOBILE = 760;
const BASE_WIDTH_DESKTOP = 1040;

function clampZoom(z: number) {
    return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z));
}

function useIsMobile() {
    const [isMobile, setIsMobile] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches,
    );
    useEffect(() => {
        const mq = window.matchMedia('(max-width: 767px)');
        const onChange = () => setIsMobile(mq.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);
    return isMobile;
}

function ExpandIcon() {
    return (
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
        </svg>
    );
}

function CloseIcon() {
    return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
        </svg>
    );
}

export function ZoomableDiagram({
    title,
    subtitle,
    labels,
    children,
}: {
    title: string;
    subtitle?: string;
    labels: ZoomDiagramLabels;
    children: ReactNode;
}) {
    const [open, setOpen] = useState(false);
    const [zoom, setZoom] = useState(1);
    const isMobile = useIsMobile();

    const openModal = () => {
        setZoom(1);
        setOpen(true);
    };

    useEffect(() => {
        if (!open) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false);
        };
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener('keydown', onKey);
        };
    }, [open]);

    const pct = Math.round(zoom * 100);
    const stageWidth = Math.round((isMobile ? BASE_WIDTH_MOBILE : BASE_WIDTH_DESKTOP) * zoom);

    return (
        <div className="zd">
            <div
                className="zd-frame"
                role="button"
                tabIndex={0}
                aria-label={labels.expand}
                onClick={openModal}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openModal();
                    }
                }}
            >
                {children}
            </div>
            <button type="button" className="zd-expand" onClick={openModal}>
                <ExpandIcon />
                {labels.expand}
            </button>
            {open &&
                createPortal(
                    <div className="zd-overlay" onClick={() => setOpen(false)} role="presentation">
                        <div
                            className="zd-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-label={title}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <header className="zd-head">
                                <div className="zd-head-text">
                                    <h3 className="zd-title">{title}</h3>
                                    {subtitle && <p className="zd-subtitle">{subtitle}</p>}
                                </div>
                                <button
                                    type="button"
                                    className="zd-ctl zd-close"
                                    onClick={() => setOpen(false)}
                                    aria-label={labels.closeDialog}
                                >
                                    <CloseIcon />
                                </button>
                                <div className="zd-controls">
                                    <button
                                        type="button"
                                        className="zd-ctl"
                                        onClick={() => setZoom((z) => clampZoom(z - ZOOM_STEP))}
                                        disabled={zoom <= ZOOM_MIN}
                                        aria-label="Zoom out"
                                    >
                                        −
                                    </button>
                                    <span className="zd-pct">{pct}%</span>
                                    <button
                                        type="button"
                                        className="zd-ctl"
                                        onClick={() => setZoom((z) => clampZoom(z + ZOOM_STEP))}
                                        disabled={zoom >= ZOOM_MAX}
                                        aria-label="Zoom in"
                                    >
                                        +
                                    </button>
                                    <button type="button" className="zd-ctl zd-reset" onClick={() => setZoom(1)}>
                                        {labels.zoomReset}
                                    </button>
                                </div>
                            </header>
                            <div className="zd-scroll">
                                <div className="zd-stage" style={{ width: stageWidth }}>
                                    {children}
                                </div>
                            </div>
                            <p className="zd-hint">{labels.zoomHint}</p>
                        </div>
                    </div>,
                    document.body,
                )}
        </div>
    );
}
