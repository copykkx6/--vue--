// src/utils/musicLogic.js

export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// 默认标准调弦 (1弦到6弦)
export const DEFAULT_TUNING = [4, 11, 7, 2, 9, 4]; // E, B, G, D, A, E

/**
 * 获取大调音阶
 * @param {string} key - 根音名，如 'C'
 * @returns {Set} - 包含调内音名的集合
 */
export function getMajorScale(key) {
  const startIndex = NOTES.indexOf(key);
  // 大调全半音关系：全 全 半 全 全 全 半
  const MAJOR_INTERVALS = [0, 2, 4, 5, 7, 9, 11];
  const scale = MAJOR_INTERVALS.map(interval => NOTES[(startIndex + interval) % 12]);
  return new Set(scale);
}

/**
 * 常用特殊调弦预设
 */
export const TUNING_PRESETS = {
  Standard: [4, 11, 7, 2, 9, 4],
  DropD: [4, 11, 7, 2, 9, 2],
  DADGAD: [2, 9, 7, 2, 9, 2],
  OpenG: [2, 11, 7, 2, 11, 7]
};