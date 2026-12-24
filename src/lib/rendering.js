const QUALITY_LEVELS = ["low", "medium", "high"];

const QUALITY_RANK = {
  low: 0,
  medium: 1,
  high: 2,
};

const getMediaPreference = (query) => {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }

  try {
    return window.matchMedia(query).matches;
  } catch {
    return false;
  }
};

const safeGetParameter = (gl, parameter) => {
  try {
    return gl.getParameter(parameter);
  } catch {
    return null;
  }
};

const safeGetExtensions = (gl) => {
  try {
    return gl.getSupportedExtensions() || [];
  } catch {
    return [];
  }
};

const safeGetContextAttributes = (gl) => {
  try {
    return gl.getContextAttributes();
  } catch {
    return null;
  }
};

const getConnection = () => {
  if (typeof navigator === "undefined") return null;

  return (
    navigator.connection ||
    navigator.mozConnection ||
    navigator.webkitConnection ||
    null
  );
};

export function detectRenderingCapabilities() {
  if (
    typeof window === "undefined" ||
    typeof document === "undefined" ||
    typeof navigator === "undefined"
  ) {
    return {
      available: false,
      reason: "Browser environment unavailable",
      webgl: {
        supported: false,
        version: null,
        webgl1: false,
        webgl2: false,
        maxTextureSize: 0,
        maxRenderbufferSize: 0,
        maxViewportDimensions: [0, 0],
        extensions: [],
        supportsFloatColorBuffer: false,
        contextAttributes: null,
      },
      device: {
        hardwareConcurrency: null,
        deviceMemory: null,
        devicePixelRatio: 1,
      },
      display: {
        viewportWidth: 0,
        viewportHeight: 0,
        viewportPixels: 0,
      },
      preferences: {
        reducedMotion: false,
        saveData: false,
      },
    };
  }

  const canvas = document.createElement("canvas");

  const contextAttributes = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
    failIfMajorPerformanceCaveat: false,
    preserveDrawingBuffer: false,
  };

  let gl = null;
  let webglVersion = null;

  try {
    gl = canvas.getContext("webgl2", contextAttributes);

    if (gl) {
      webglVersion = 2;
    }
  } catch {
    gl = null;
  }

  if (!gl) {
    try {
      gl = canvas.getContext("webgl", contextAttributes);

      if (gl) {
        webglVersion = 1;
      }
    } catch {
      gl = null;
    }
  }

  const extensions = gl ? safeGetExtensions(gl) : [];

  const maxTextureSize = gl
    ? safeGetParameter(gl, gl.MAX_TEXTURE_SIZE) || 0
    : 0;

  const maxRenderbufferSize = gl
    ? safeGetParameter(gl, gl.MAX_RENDERBUFFER_SIZE) || 0
    : 0;

  const viewportLimits = gl
    ? safeGetParameter(gl, gl.MAX_VIEWPORT_DIMS)
    : null;

  const maxViewportDimensions = viewportLimits
    ? Array.from(viewportLimits)
    : [0, 0];

  const actualContextAttributes = gl
    ? safeGetContextAttributes(gl)
    : null;

  const supportsFloatColorBuffer =
    webglVersion === 2
      ? extensions.includes("EXT_color_buffer_float")
      : webglVersion === 1 &&
        extensions.includes("WEBGL_color_buffer_float");

  const webglAvailable = Boolean(gl);

  if (gl) {
    try {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      // Context release is best-effort.
    }
  }

  const viewportWidth = Math.max(0, window.innerWidth);
  const viewportHeight = Math.max(0, window.innerHeight);

  const devicePixelRatio = Math.max(
    1,
    window.devicePixelRatio || 1,
  );

  const connection = getConnection();

  return {
    available: webglAvailable,

    reason: webglAvailable
      ? null
      : "WebGL is unavailable",

    webgl: {
      supported: webglAvailable,
      version: webglVersion,
      webgl1: webglVersion === 1,
      webgl2: webglVersion === 2,

      maxTextureSize,
      maxRenderbufferSize,
      maxViewportDimensions,

      extensions,
      supportsFloatColorBuffer,

      contextAttributes: actualContextAttributes,
    },

    device: {
      hardwareConcurrency:
        Number.isFinite(navigator.hardwareConcurrency)
          ? navigator.hardwareConcurrency
          : null,

      deviceMemory:
        Number.isFinite(navigator.deviceMemory)
          ? navigator.deviceMemory
          : null,

      devicePixelRatio,
    },

    display: {
      viewportWidth,
      viewportHeight,
      viewportPixels: viewportWidth * viewportHeight,
    },

    preferences: {
      reducedMotion: getMediaPreference(
        "(prefers-reduced-motion: reduce)",
      ),

      saveData: Boolean(connection?.saveData),
    },
  };
}

export const QUALITY_PROFILES = {
  high: {
    label: "High",

    maxDevicePixelRatio: 3,
    pixelBudget: 4.8e6,

    shaderDetail: 4,
    animationScale: 1,
    simulationScale: 1,

    interactiveEffects: true,
    advancedLighting: true,
    postProcessing: true,
  },

  medium: {
    label: "Medium",

    maxDevicePixelRatio: 2,
    pixelBudget: 2.4e6,

    shaderDetail: 3,
    animationScale: 0.85,
    simulationScale: 0.75,

    interactiveEffects: true,
    advancedLighting: false,
    postProcessing: false,
  },

  low: {
    label: "Low",

    maxDevicePixelRatio: 1.5,
    pixelBudget: 1.2e6,

    shaderDetail: 2,
    animationScale: 0.65,
    simulationScale: 0.5,

    interactiveEffects: true,
    advancedLighting: false,
    postProcessing: false,
  },
};

export function getQualityProfile(quality = "medium") {
  if (quality === "auto") {
    return QUALITY_PROFILES.medium;
  }

  return (
    QUALITY_PROFILES[quality] ||
    QUALITY_PROFILES.medium
  );
}

export function getInitialQuality(capabilities) {
  if (!capabilities?.available) {
    return "low";
  }

  const hardwareConcurrency =
    capabilities.device?.hardwareConcurrency;

  const deviceMemory =
    capabilities.device?.deviceMemory;

  const hasReliableHardwareInformation =
    Number.isFinite(hardwareConcurrency) &&
    Number.isFinite(deviceMemory);

  if (
    hasReliableHardwareInformation &&
    deviceMemory <= 2 &&
    hardwareConcurrency <= 4
  ) {
    return "low";
  }

  if (
    hasReliableHardwareInformation &&
    deviceMemory >= 8 &&
    hardwareConcurrency >= 8
  ) {
    return "high";
  }

  return "medium";
}

export function createAdaptiveQualityController({
  initialQuality = "medium",
  onQualityChange,

  downgradeSamples = 3,
  moderateSamples = 5,
  upgradeSamples = 8,

  cooldownDuration = 10000,
} = {}) {
  let currentQuality = QUALITY_LEVELS.includes(initialQuality)
    ? initialQuality
    : "medium";

  let poorCount = 0;
  let moderateCount = 0;
  let goodCount = 0;

  let lastChangeTime = Date.now();

  const resetCounters = () => {
    poorCount = 0;
    moderateCount = 0;
    goodCount = 0;
  };

  const changeQuality = (nextQuality) => {
    if (
      !QUALITY_LEVELS.includes(nextQuality) ||
      nextQuality === currentQuality
    ) {
      return;
    }

    currentQuality = nextQuality;
    lastChangeTime = Date.now();

    resetCounters();

    onQualityChange?.(nextQuality);
  };

  const update = (metrics) => {
    if (!metrics || typeof metrics !== "object") {
      return currentQuality;
    }

    const status = metrics.stableStatus;
    const historyLength = Number(metrics.historyLength) || 0;

    if (
      historyLength < 3 ||
      !["poor", "moderate", "good"].includes(status)
    ) {
      return currentQuality;
    }

    if (Date.now() - lastChangeTime < cooldownDuration) {
      resetCounters();
      return currentQuality;
    }

    if (status === "poor") {
      poorCount++;
      moderateCount = 0;
      goodCount = 0;
    } else if (status === "moderate") {
      moderateCount++;
      poorCount = 0;
      goodCount = 0;
    } else {
      goodCount++;
      poorCount = 0;
      moderateCount = 0;
    }

    const currentIndex = QUALITY_RANK[currentQuality];

    if (
      poorCount >= downgradeSamples ||
      moderateCount >= moderateSamples
    ) {
      if (currentIndex > 0) {
        changeQuality(
          QUALITY_LEVELS[currentIndex - 1],
        );
      } else {
        resetCounters();
      }
    } else if (goodCount >= upgradeSamples) {
      if (currentIndex < QUALITY_LEVELS.length - 1) {
        changeQuality(
          QUALITY_LEVELS[currentIndex + 1],
        );
      } else {
        resetCounters();
      }
    }

    return currentQuality;
  };

  const reset = (quality = currentQuality) => {
    currentQuality = QUALITY_LEVELS.includes(quality)
      ? quality
      : "medium";

    lastChangeTime = Date.now();

    resetCounters();
  };

  return {
    update,
    reset,
    getQuality: () => currentQuality,
  };
}

export function createPerformanceMonitor({
  onUpdate,

  sampleDuration = 2000,
  historySize = 5,
  calibrationSamples = 3,
} = {}) {
  let animationFrameId = null;
  let running = false;

  let previousFrameTime = 0;
  let sampleStartTime = 0;

  let frameCount = 0;
  let frameIntervals = [];

  let history = [];
  let calibrationHistory = [];

  let baselineFrameTime = null;

  const getAverage = (values) => {
    if (!values.length) return 0;

    return (
      values.reduce(
        (total, value) => total + value,
        0,
      ) / values.length
    );
  };

  const getMedian = (values) => {
    if (!values.length) return 0;

    const sorted = [...values].sort(
      (a, b) => a - b,
    );

    const middle = Math.floor(sorted.length / 2);

    if (sorted.length % 2 === 0) {
      return (
        sorted[middle - 1] + sorted[middle]
      ) / 2;
    }

    return sorted[middle];
  };

  const getLowerPercentile = (
    values,
    percentile = 0.2,
  ) => {
    if (!values.length) return 0;

    const sorted = [...values].sort(
      (a, b) => a - b,
    );

    const index = Math.min(
      sorted.length - 1,
      Math.floor(
        (sorted.length - 1) * percentile,
      ),
    );

    return sorted[index];
  };

  const reportPerformance = (timestamp) => {
    const elapsed = timestamp - sampleStartTime;

    if (
      elapsed < sampleDuration ||
      !frameIntervals.length
    ) {
      return;
    }

    const averageFrameTime = getAverage(frameIntervals);
    const medianFrameTime = getMedian(frameIntervals);

    const sampleBaseline = getLowerPercentile(
      frameIntervals,
      0.2,
    );

    calibrationHistory.push(sampleBaseline);

    if (calibrationHistory.length > calibrationSamples) {
      calibrationHistory.shift();
    }

    baselineFrameTime = getMedian(calibrationHistory);

    const droppedFrameThreshold =
      baselineFrameTime * 1.5;

    const droppedFrameCount = frameIntervals.filter(
      (interval) =>
        interval > droppedFrameThreshold,
    ).length;

    const droppedFrameRatio =
      (droppedFrameCount / frameIntervals.length) * 100;

    const fps =
      averageFrameTime > 0
        ? 1000 / averageFrameTime
        : 0;

    const estimatedRefreshRate =
      baselineFrameTime > 0
        ? 1000 / baselineFrameTime
        : 0;

    const result = {
      fps: Math.round(fps * 10) / 10,

      averageFrameTime:
        Math.round(averageFrameTime * 100) / 100,

      medianFrameTime:
        Math.round(medianFrameTime * 100) / 100,

      targetFps:
        Math.round(estimatedRefreshRate * 10) / 10,

      targetFrameTime:
        Math.round(baselineFrameTime * 100) / 100,

      baselineFrameTime:
        Math.round(baselineFrameTime * 100) / 100,

      frameCount,

      droppedFrameRatio:
        Math.round(droppedFrameRatio * 10) / 10,

      sampleDuration: Math.round(elapsed),

      status: "unclassified",
    };

    history.push(result);

    if (history.length > historySize) {
      history.shift();
    }

    const averageFps = getAverage(
      history.map((item) => item.fps),
    );

    const averageDroppedFrameRatio = getAverage(
      history.map(
        (item) => item.droppedFrameRatio,
      ),
    );

    const historyAverageFrameTime = getAverage(
      history.map((item) => item.averageFrameTime),
    );

    const averageBaselineFrameTime = getAverage(
      history.map((item) => item.baselineFrameTime),
    );

    const frameTimeRatio = averageBaselineFrameTime > 0
      ? historyAverageFrameTime / averageBaselineFrameTime
      : 1;

    let stableStatus = "good";

    if (
      averageDroppedFrameRatio >= 18 ||
      frameTimeRatio >= 1.45
    ) {
      stableStatus = "poor";
    } else if (
      averageDroppedFrameRatio >= 8 ||
      frameTimeRatio >= 1.18
    ) {
      stableStatus = "moderate";
    }

    onUpdate?.({
      ...result,

      averageFps:
        Math.round(averageFps * 10) / 10,

      averageDroppedFrameRatio:
        Math.round(averageDroppedFrameRatio * 10) / 10,

      historyLength: history.length,

      stableStatus: history.length >= 3
        ? stableStatus
        : "unknown",

      measurement: "global-frame-pacing",
    });

    frameIntervals = [];
    frameCount = 0;
    sampleStartTime = timestamp;
  };

  const resetMeasurements = () => {
    previousFrameTime = 0;
    sampleStartTime = 0;

    frameIntervals = [];
    frameCount = 0;

    history = [];
    calibrationHistory = [];

    baselineFrameTime = null;
  };

  const handleVisibilityChange = () => {
    if (document.hidden) {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }

      resetMeasurements();
      return;
    }

    resetMeasurements();

    if (running && animationFrameId === null) {
      animationFrameId = requestAnimationFrame(measureFrame);
    }
  };

  const measureFrame = (timestamp) => {
    if (!running) return;

    if (document.hidden) {
      animationFrameId = null;
      return;
    }

    if (previousFrameTime > 0) {
      const frameInterval =
        timestamp - previousFrameTime;

      if (
        frameInterval > 0 &&
        frameInterval < 1000
      ) {
        frameIntervals.push(frameInterval);
        frameCount++;
      }
    }

    previousFrameTime = timestamp;

    if (!sampleStartTime) {
      sampleStartTime = timestamp;
    }

    if (
      timestamp - sampleStartTime >= sampleDuration
    ) {
      reportPerformance(timestamp);
    }

    animationFrameId =
      requestAnimationFrame(measureFrame);
  };

  const start = () => {
    if (
      running ||
      typeof document === "undefined" ||
      typeof requestAnimationFrame !== "function"
    ) {
      return;
    }

    running = true;

    resetMeasurements();

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange,
    );

    if (!document.hidden) {
      animationFrameId =
        requestAnimationFrame(measureFrame);
    }
  };

  const stop = () => {
    running = false;

    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }

    if (typeof document !== "undefined") {
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange,
      );
    }

    resetMeasurements();
  };

  return {
    start,
    stop,
  };
}

export function createEffectPerformanceStore() {
  const effects = new Map();
  const listeners = new Set();

  const getSnapshot = () => {
    return Object.fromEntries(effects.entries());
  };

  const notify = () => {
    const snapshot = getSnapshot();

    listeners.forEach((listener) => {
      listener(snapshot);
    });
  };

  const report = (effectId, metrics) => {
    if (
      typeof effectId !== "string" ||
      !effectId.trim() ||
      !metrics ||
      typeof metrics !== "object"
    ) {
      return false;
    }

    const previous = effects.get(effectId) || {};

    effects.set(effectId, {
      ...previous,
      ...metrics,
      effectId,
      updatedAt:
        typeof performance !== "undefined"
          ? performance.now()
          : Date.now(),
    });

    notify();

    return true;
  };

  const remove = (effectId) => {
    if (!effects.has(effectId)) return;

    effects.delete(effectId);
    notify();
  };

  const subscribe = (listener) => {
    if (typeof listener !== "function") {
      return () => {};
    }

    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  };

  return {
    report,
    remove,
    subscribe,
    getSnapshot,
  };
}
