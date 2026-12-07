import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useRegistration } from '../../context/RegistrationContext';

interface GestureTarget {
  path: string | 'BACK';
  label: string;
}

interface SwipeFeedback {
  direction: 'left' | 'right';
  label: string;
  progress: number; // 0 to 1
}

const INTERACTIVE_TAGS = new Set([
  'INPUT',
  'TEXTAREA',
  'SELECT',
  'OPTION',
  'BUTTON',
  'A',
  'LABEL',
]);

function shouldIgnoreGestureStart(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;

  // Do not hijack gestures when a modal/drawer overlay is open
  if (
    document.querySelector('[role="dialog"], [aria-modal="true"], .fixed.inset-0.z-50')
  ) {
    return true;
  }

  let el: HTMLElement | null = target;
  while (el && el !== document.body) {
    if (INTERACTIVE_TAGS.has(el.tagName)) {
      return true;
    }

    if (
      el.isContentEditable ||
      el.dataset.noSwipe === 'true' ||
      el.getAttribute('role') === 'slider' ||
      el.classList.contains('leaflet-container') ||
      el.classList.contains('touch-none') ||
      el.classList.contains('touch-pan-x')
    ) {
      return true;
    }

    // Respect horizontally scrollable strips (category chips, filter tabs, tables)
    const style = window.getComputedStyle(el);
    if (
      (style.overflowX === 'auto' || style.overflowX === 'scroll') &&
      el.scrollWidth > el.clientWidth + 6
    ) {
      return true;
    }

    el = el.parentElement;
  }

  return false;
}

export const GestureNavigationLayer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { jobType } = useRegistration();

  const [feedback, setFeedback] = useState<SwipeFeedback | null>(null);

  const isPartTimeMode =
    location.pathname.includes('part-time') ||
    (!location.pathname.includes('full-time') && user?.jobTypePreference !== 'FULL_TIME');

  const workerHomePath = isPartTimeMode
    ? '/home/worker/part-time'
    : '/home/worker/full-time';

  const { leftTarget, rightTarget } = useMemo<{
    leftTarget: GestureTarget | null; // Swipe Left (next)
    rightTarget: GestureTarget | null; // Swipe Right (prev/back)
  }>(() => {
    const path = location.pathname;

    // 1. Worker primary bottom navigation tabs
    const workerTabs: { path: string; label: string; match: (p: string) => boolean }[] = [
      { path: workerHomePath, label: 'Home', match: (p) => p.startsWith('/home/worker') },
      { path: '/worker/nearby', label: 'Nearby', match: (p) => p === '/worker/nearby' },
      ...(!isPartTimeMode
        ? [{ path: '/worker/applied', label: 'Applied', match: (p: string) => p === '/worker/applied' }]
        : []),
      { path: '/worker/saved', label: 'Saved', match: (p) => p === '/worker/saved' },
      { path: '/worker/settings', label: 'Profile', match: (p) => p === '/worker/settings' },
    ];

    const workerTabIdx = workerTabs.findIndex((t) => t.match(path));
    if (workerTabIdx !== -1) {
      return {
        leftTarget:
          workerTabIdx < workerTabs.length - 1
            ? {
                path: workerTabs[workerTabIdx + 1].path,
                label: workerTabs[workerTabIdx + 1].label,
              }
            : null,
        rightTarget:
          workerTabIdx > 0
            ? {
                path: workerTabs[workerTabIdx - 1].path,
                label: workerTabs[workerTabIdx - 1].label,
              }
            : null,
      };
    }

    // 2. Owner primary bottom navigation tabs
    const ownerTabs: { path: string; label: string; match: (p: string) => boolean }[] = [
      { path: '/home/owner', label: 'Home', match: (p) => p === '/home/owner' },
      {
        path: '/owner/jobs',
        label: 'My Jobs',
        match: (p) => p.startsWith('/owner/jobs') && p !== '/owner/jobs/create',
      },
      {
        path: '/owner/jobs/create',
        label: 'Post Job',
        match: (p) => p === '/owner/jobs/create',
      },
      {
        path: '/owner/applicants',
        label: 'Candidates',
        match: (p) => p.startsWith('/owner/applicants') || p.startsWith('/owner/candidates'),
      },
      { path: '/owner/settings', label: 'Profile', match: (p) => p === '/owner/settings' },
    ];

    const ownerTabIdx = ownerTabs.findIndex((t) => t.match(path));
    if (ownerTabIdx !== -1) {
      return {
        leftTarget:
          ownerTabIdx < ownerTabs.length - 1
            ? {
                path: ownerTabs[ownerTabIdx + 1].path,
                label: ownerTabs[ownerTabIdx + 1].label,
              }
            : null,
        rightTarget:
          ownerTabIdx > 0
            ? {
                path: ownerTabs[ownerTabIdx - 1].path,
                label: ownerTabs[ownerTabIdx - 1].label,
              }
            : null,
      };
    }

    // 3. Entry & onboarding flows
    if (path === '/splash') {
      return { leftTarget: null, rightTarget: null };
    }
    if (path === '/language') {
      return {
        leftTarget: { path: '/select-role', label: 'Choose Role' },
        rightTarget: null,
      };
    }
    if (path === '/select-role') {
      return {
        leftTarget: null,
        rightTarget: { path: '/language', label: 'Language' },
      };
    }
    if (path === '/login/worker' || path === '/login/owner') {
      return {
        leftTarget: null,
        rightTarget: { path: '/select-role', label: 'Role Select' },
      };
    }
    if (path === '/worker/select-job-type') {
      return {
        leftTarget: null,
        rightTarget: { path: '/login/worker', label: 'Worker Login' },
      };
    }

    // 4. Worker registration steps
    const workerRegBackMap: Record<string, GestureTarget> = {
      '/worker/register/personal': { path: '/worker/select-job-type', label: 'Job Type' },
      '/worker/register/education': { path: '/worker/register/personal', label: 'Personal Info' },
      '/worker/register/part-time-preferences': {
        path: '/worker/register/education',
        label: 'Education',
      },
      '/worker/register/full-time-professional': {
        path: '/worker/register/education',
        label: 'Education',
      },
      '/worker/register/location': {
        path:
          jobType === 'PART_TIME'
            ? '/worker/register/part-time-preferences'
            : '/worker/register/full-time-professional',
        label: 'Preferences',
      },
    };
    if (workerRegBackMap[path]) {
      return { leftTarget: null, rightTarget: workerRegBackMap[path] };
    }
    if (path === '/worker/profile-created') {
      return {
        leftTarget: { path: workerHomePath, label: 'Home Feed' },
        rightTarget: null,
      };
    }

    // 5. Owner registration steps
    const ownerRegBackMap: Record<string, GestureTarget> = {
      '/owner/register/personal': { path: '/login/owner', label: 'Owner Login' },
      '/owner/register/business-type': {
        path: '/owner/register/personal',
        label: 'Owner Info',
      },
      '/owner/register/business-details': {
        path: '/owner/register/business-type',
        label: 'Business Type',
      },
      '/owner/register/location': {
        path: '/owner/register/business-details',
        label: 'Business Info',
      },
      '/owner/register/verification': {
        path: '/owner/register/location',
        label: 'Location',
      },
      '/owner/register/review': {
        path: '/owner/register/verification',
        label: 'Verification',
      },
    };
    if (ownerRegBackMap[path]) {
      return { leftTarget: null, rightTarget: ownerRegBackMap[path] };
    }
    if (path === '/owner/register/success') {
      return {
        leftTarget: { path: '/home/owner', label: 'Owner Home' },
        rightTarget: null,
      };
    }

    // 6. Search & Filters pair
    if (path === '/worker/search' || path === '/worker/jobs') {
      return {
        leftTarget: { path: '/worker/search/filters', label: 'Filters' },
        rightTarget: { path: 'BACK', label: 'Back' },
      };
    }
    if (path === '/worker/search/filters') {
      return {
        leftTarget: null,
        rightTarget: { path: 'BACK', label: 'Results' },
      };
    }

    // 7. Job Details & all remaining subpages: swipe right goes back cleanly
    return {
      leftTarget: null,
      rightTarget: { path: 'BACK', label: 'Back' },
    };
  }, [location.pathname, workerHomePath, isPartTimeMode, jobType]);

  const targetsRef = useRef({ leftTarget, rightTarget, workerHomePath, role: user?.role });
  targetsRef.current = { leftTarget, rightTarget, workerHomePath, role: user?.role };

  const gestureRef = useRef<{
    active: boolean;
    lockedAxis: 'none' | 'horizontal' | 'vertical';
    startX: number;
    startY: number;
    startTime: number;
    lastX: number;
  }>({
    active: false,
    lockedAxis: 'none',
    startX: 0,
    startY: 0,
    startTime: 0,
    lastX: 0,
  });

  useEffect(() => {
    setFeedback(null);
  }, [location.pathname]);

  useEffect(() => {
    const executeTarget = (target: GestureTarget) => {
      if (target.path === 'BACK') {
        if (window.history.length > 1) {
          navigate(-1);
        } else {
          navigate(
            targetsRef.current.role === 'owner'
              ? '/home/owner'
              : targetsRef.current.workerHomePath
          );
        }
      } else {
        navigate(target.path);
      }
    };

    let pointerState: {
      active: boolean;
      pointerId: number;
      lockedAxis: 'none' | 'horizontal' | 'vertical';
      startX: number;
      startY: number;
      startTime: number;
    } = {
      active: false,
      pointerId: -1,
      lockedAxis: 'none',
      startX: 0,
      startY: 0,
      startTime: 0,
    };

    let wheelAccumX = 0;
    let wheelResetTimer: ReturnType<typeof setTimeout> | null = null;
    let wheelCooldownUntil = 0;

    const resetWheelGesture = () => {
      wheelAccumX = 0;
      if (wheelResetTimer) {
        clearTimeout(wheelResetTimer);
        wheelResetTimer = null;
      }
      setFeedback(null);
    };

    // 1. Touch gestures (Mobile, Windows Touchscreen, Chrome DevTools Mobile Mode)
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        gestureRef.current.active = false;
        setFeedback(null);
        return;
      }

      if (shouldIgnoreGestureStart(e.target)) {
        gestureRef.current.active = false;
        return;
      }

      const touch = e.touches[0];
      gestureRef.current = {
        active: true,
        lockedAxis: 'none',
        startX: touch.clientX,
        startY: touch.clientY,
        startTime: Date.now(),
        lastX: touch.clientX,
      };
    };

    const handleTouchMove = (e: TouchEvent) => {
      const state = gestureRef.current;
      if (!state.active || e.touches.length !== 1) return;

      const touch = e.touches[0];
      const dx = touch.clientX - state.startX;
      const dy = touch.clientY - state.startY;
      state.lastX = touch.clientX;

      if (state.lockedAxis === 'none') {
        if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) {
          state.lockedAxis = 'vertical';
          state.active = false;
          setFeedback(null);
          return;
        }
        if (Math.abs(dx) > 22 && Math.abs(dx) > Math.abs(dy) * 1.45) {
          state.lockedAxis = 'horizontal';
        }
      }

      if (state.lockedAxis === 'horizontal') {
        const direction = dx < 0 ? 'left' : 'right';
        const target =
          direction === 'left'
            ? targetsRef.current.leftTarget
            : targetsRef.current.rightTarget;

        if (!target) {
          setFeedback(null);
          return;
        }

        const progress = Math.min(1, Math.abs(dx) / 85);
        setFeedback({
          direction,
          label: target.label,
          progress,
        });
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const state = gestureRef.current;
      if (!state.active) {
        setFeedback(null);
        return;
      }

      const touch = e.changedTouches[0];
      const dx = (touch ? touch.clientX : state.lastX) - state.startX;
      const dy = (touch ? touch.clientY : state.startY) - state.startY;
      const elapsed = Date.now() - state.startTime;

      const isHorizontalIntent =
        state.lockedAxis === 'horizontal' ||
        (Math.abs(dx) > Math.abs(dy) * 1.65 && Math.abs(dx) > 36);

      const meetsThreshold =
        Math.abs(dx) >= 72 || (Math.abs(dx) >= 48 && elapsed <= 260);

      if (isHorizontalIntent && meetsThreshold) {
        const target =
          dx < 0 ? targetsRef.current.leftTarget : targetsRef.current.rightTarget;
        if (target) {
          executeTarget(target);
        }
      }

      gestureRef.current.active = false;
      gestureRef.current.lockedAxis = 'none';
      setFeedback(null);
    };

    const handleTouchCancel = () => {
      gestureRef.current.active = false;
      gestureRef.current.lockedAxis = 'none';
      setFeedback(null);
    };

    // 2. Windows Precision Touchpad two-finger horizontal swipe (wheel deltaX)
    const handleWheel = (e: WheelEvent) => {
      if (Date.now() < wheelCooldownUntil) return;
      if (e.ctrlKey || e.shiftKey) return;
      if (shouldIgnoreGestureStart(e.target)) return;

      // Require clear horizontal trackpad swipe over vertical scrolling
      if (Math.abs(e.deltaX) < 5 || Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.55) {
        return;
      }

      wheelAccumX += e.deltaX;

      if (wheelResetTimer) clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(resetWheelGesture, 220);

      // On Windows trackpad, positive deltaX = two-finger swipe left (next), negative = swipe right (back/prev)
      const direction: 'left' | 'right' = wheelAccumX > 0 ? 'left' : 'right';
      const target =
        direction === 'left'
          ? targetsRef.current.leftTarget
          : targetsRef.current.rightTarget;

      if (!target) {
        setFeedback(null);
        return;
      }

      const threshold = 110;
      const progress = Math.min(1, Math.abs(wheelAccumX) / threshold);
      setFeedback({
        direction,
        label: target.label,
        progress,
      });

      if (Math.abs(wheelAccumX) >= threshold) {
        wheelCooldownUntil = Date.now() + 700;
        resetWheelGesture();
        executeTarget(target);
      }
    };

    // 3. Windows desktop mouse edge-swipe (left edge or right edge, avoiding scrollbar & text selection)
    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (shouldIgnoreGestureStart(e.target)) return;

      const vw = window.innerWidth;
      const inLeftEdge = e.clientX >= 4 && e.clientX <= 48;
      const inRightEdge = e.clientX >= vw - 64 && e.clientX <= vw - 20;
      if (!inLeftEdge && !inRightEdge) return;

      pointerState = {
        active: true,
        pointerId: e.pointerId,
        lockedAxis: 'none',
        startX: e.clientX,
        startY: e.clientY,
        startTime: Date.now(),
      };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!pointerState.active || e.pointerId !== pointerState.pointerId) return;

      const dx = e.clientX - pointerState.startX;
      const dy = e.clientY - pointerState.startY;

      if (pointerState.lockedAxis === 'none') {
        if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) {
          pointerState.active = false;
          setFeedback(null);
          return;
        }
        if (Math.abs(dx) > 20 && Math.abs(dx) > Math.abs(dy) * 1.45) {
          pointerState.lockedAxis = 'horizontal';
        }
      }

      if (pointerState.lockedAxis === 'horizontal') {
        const direction = dx < 0 ? 'left' : 'right';
        const target =
          direction === 'left'
            ? targetsRef.current.leftTarget
            : targetsRef.current.rightTarget;
        if (!target) {
          setFeedback(null);
          return;
        }
        setFeedback({
          direction,
          label: target.label,
          progress: Math.min(1, Math.abs(dx) / 85),
        });
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!pointerState.active || e.pointerId !== pointerState.pointerId) return;

      const dx = e.clientX - pointerState.startX;
      const dy = e.clientY - pointerState.startY;
      const elapsed = Date.now() - pointerState.startTime;

      const isHorizontalIntent =
        pointerState.lockedAxis === 'horizontal' ||
        (Math.abs(dx) > Math.abs(dy) * 1.65 && Math.abs(dx) > 36);
      const meetsThreshold =
        Math.abs(dx) >= 72 || (Math.abs(dx) >= 48 && elapsed <= 260);

      if (isHorizontalIntent && meetsThreshold && !window.getSelection()?.toString()) {
        const target =
          dx < 0 ? targetsRef.current.leftTarget : targetsRef.current.rightTarget;
        if (target) {
          executeTarget(target);
        }
      }

      pointerState.active = false;
      pointerState.lockedAxis = 'none';
      setFeedback(null);
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchCancel, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      if (wheelResetTimer) clearTimeout(wheelResetTimer);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchCancel);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [navigate]);

  if (!feedback || feedback.progress < 0.25) return null;

  const isReady = feedback.progress >= 0.85;

  return (
    <div
      aria-hidden="true"
      className={`fixed top-1/2 -translate-y-1/2 z-50 pointer-events-none transition-all duration-100 ${
        feedback.direction === 'right' ? 'left-3' : 'right-3'
      }`}
      style={{
        opacity: Math.min(1, feedback.progress * 1.25),
        transform: `translateY(-50%) scale(${0.92 + feedback.progress * 0.08})`,
      }}
    >
      <div
        className={`flex items-center gap-1.5 px-3 py-2 rounded-full shadow-lg border text-xs font-bold backdrop-blur-md transition-colors ${
          isReady
            ? 'bg-[#008C52] text-white border-[#006B40]'
            : 'bg-white/95 text-[#17231D] border-[#E1EAE5]'
        }`}
      >
        {feedback.direction === 'right' && <ChevronLeft className="w-4 h-4 shrink-0" />}
        <span>{feedback.label}</span>
        {feedback.direction === 'left' && <ChevronRight className="w-4 h-4 shrink-0" />}
      </div>
    </div>
  );
};
