import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  getQualityProfile,
  getInitialQuality,
  createPerformanceMonitor,
  createAdaptiveQualityController,
  createEffectPerformanceStore,
} from "../lib/rendering.js";

const RenderingContext = createContext(null);

const QUALITY_RANK = {
  low: 0,
  medium: 1,
  high: 2,
};

function getLowerQuality(first, second) {
  return QUALITY_RANK[first] <= QUALITY_RANK[second]
    ? first
    : second;
}

function createEffectController(initialQuality, onQualityChange) {
  return createAdaptiveQualityController({
    initialQuality,
    onQualityChange,
  });
}

export function RenderingProvider({
  children,
  initialCapabilities,
}) {
  const initialQuality = getInitialQuality(initialCapabilities);

  const [qualityMode, setQualityModeState] = useState("auto");
  const [autoQuality, setAutoQuality] = useState(initialQuality);
  const [performance, setPerformance] = useState(null);
  const [effectPerformance, setEffectPerformance] = useState({});
  const [effectQualities, setEffectQualities] = useState({});

  const qualityModeRef = useRef("auto");
  const autoQualityRef = useRef(initialQuality);

  const effectStoreRef = useRef(null);
  const effectControllersRef = useRef(new Map());
  const effectQualityRef = useRef({});
  const autoControllerRef = useRef(null);

  autoQualityRef.current = autoQuality;

  if (!autoControllerRef.current) {
    autoControllerRef.current = createAdaptiveQualityController({
      initialQuality,
      onQualityChange: (quality) => {
        autoQualityRef.current = quality;
        setAutoQuality(quality);
      },
    });
  }

  if (!effectStoreRef.current) {
    effectStoreRef.current = createEffectPerformanceStore();
  }

  const setEffectQuality = useCallback((effectId, quality) => {
    if (qualityModeRef.current !== "auto") return;

    const next = {
      ...effectQualityRef.current,
      [effectId]: quality,
    };

    effectQualityRef.current = next;
    setEffectQualities(next);
  }, []);

  const clearEffectQualities = useCallback(() => {
    effectQualityRef.current = {};
    setEffectQualities({});
  }, []);

  const getEffectController = useCallback(
    (effectId) => {
      if (!effectId) return null;

      const controllers = effectControllersRef.current;

      if (!controllers.has(effectId)) {
        const controller = createEffectController(
          autoQualityRef.current,
          (quality) => {
            setEffectQuality(effectId, quality);
          },
        );

        controllers.set(effectId, controller);
      }

      return controllers.get(effectId);
    },
    [setEffectQuality],
  );

  const reportEffectMetrics = useCallback(
    (effectId, metrics) => {
      if (!effectId || !metrics) return;

      effectStoreRef.current.report(effectId, metrics);

      if (qualityModeRef.current !== "auto") return;

      const controller = getEffectController(effectId);

      controller?.update(metrics);
    },
    [getEffectController],
  );

  const removeEffectMetrics = useCallback(
    (effectId) => {
      if (!effectId) return;

      effectStoreRef.current.remove(effectId);
      effectControllersRef.current.delete(effectId);

      const next = {
        ...effectQualityRef.current,
      };

      delete next[effectId];

      effectQualityRef.current = next;
      setEffectQualities(next);
    },
    [],
  );

  const setQualityMode = useCallback(
    (mode) => {
      if (!["auto", "high", "medium", "low"].includes(mode)) {
        return;
      }

      qualityModeRef.current = mode;
      setQualityModeState(mode);

      clearEffectQualities();

      if (mode === "auto") {
        const currentQuality =
          autoControllerRef.current.getQuality();

        autoControllerRef.current.reset(currentQuality);

        autoQualityRef.current = currentQuality;
        setAutoQuality(currentQuality);

        effectControllersRef.current.forEach((controller) => {
          controller.reset(currentQuality);
        });

        return;
      }

      effectControllersRef.current.forEach((controller) => {
        controller.reset(mode);
      });
    },
    [clearEffectQualities],
  );

  const getEffectQuality = useCallback(
    (effectId) => {
      const globalQuality =
        qualityMode === "auto" ? autoQuality : qualityMode;

      if (qualityMode !== "auto") {
        return globalQuality;
      }

      const localQuality = effectQualities[effectId];

      if (!localQuality) {
        return globalQuality;
      }

      return getLowerQuality(globalQuality, localQuality);
    },
    [qualityMode, autoQuality, effectQualities],
  );

  const getEffectProfile = useCallback(
    (effectId) => {
      return getQualityProfile(getEffectQuality(effectId));
    },
    [getEffectQuality],
  );

  useEffect(() => {
    const unsubscribe = effectStoreRef.current.subscribe(
      (snapshot) => {
        setEffectPerformance(snapshot);
      },
    );

    setEffectPerformance(
      effectStoreRef.current.getSnapshot(),
    );

    return unsubscribe;
  }, []);

  useEffect(() => {
    const monitor = createPerformanceMonitor({
      sampleDuration: 2000,
      historySize: 5,

      onUpdate: (metrics) => {
        setPerformance(metrics);

        if (qualityModeRef.current === "auto") {
          autoControllerRef.current?.update(metrics);
        }

        if (import.meta.env.DEV) {
          console.log("RENDERING PERFORMANCE:", metrics);
        }
      },
    });

    monitor.start();

    return () => {
      monitor.stop();
    };
  }, []);

  useEffect(() => {
    if (qualityMode !== "auto") return;

    effectControllersRef.current.forEach(
      (controller, effectId) => {
        if (!effectQualityRef.current[effectId]) {
          controller.reset(autoQuality);
        }
      },
    );
  }, [autoQuality, qualityMode]);

  const activeQuality =
    qualityMode === "auto" ? autoQuality : qualityMode;

  const qualityProfile = useMemo(
    () => getQualityProfile(activeQuality),
    [activeQuality],
  );

  const preferences =
    initialCapabilities?.preferences || {};

  const value = useMemo(
    () => ({
      capabilities: initialCapabilities,
      preferences,

      reducedMotion: Boolean(preferences.reducedMotion),
      saveData: Boolean(preferences.saveData),

      qualityMode,
      setQualityMode,

      activeQuality,
      qualityProfile,

      getEffectQuality,
      getEffectProfile,

      performance,
      effectPerformance,
      effectQualities,

      reportEffectMetrics,
      removeEffectMetrics,

      isReady: Boolean(initialCapabilities),
    }),
    [
      initialCapabilities,
      preferences,
      qualityMode,
      setQualityMode,
      activeQuality,
      qualityProfile,
      getEffectQuality,
      getEffectProfile,
      performance,
      effectPerformance,
      effectQualities,
      reportEffectMetrics,
      removeEffectMetrics,
    ],
  );

  return (
    <RenderingContext.Provider value={value}>
      {children}
    </RenderingContext.Provider>
  );
}

export function useRendering() {
  const context = useContext(RenderingContext);

  if (!context) {
    throw new Error(
      "useRendering must be used inside RenderingProvider",
    );
  }

  return context;
}
