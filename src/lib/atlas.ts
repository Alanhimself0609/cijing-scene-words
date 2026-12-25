/**
 * 图集取格工具：新场景是「2×2 四宫格分张生成」的 3–5 张图，
 * 老场景只有 1 张 4×3 = 12 格大图。前端所有消费方统一走这里，
 * 不再各自写死 400% / 300% 的背景图位置。
 */

export type AtlasGrid = { cols: number; rows: number; perSheet: number };

/** 老场景的格子布局：单张 4 列 × 3 行 = 12 格 */
export const DEFAULT_ATLAS_GRID: AtlasGrid = { cols: 4, rows: 3, perSheet: 12 };

function safeGrid(grid?: AtlasGrid | null): AtlasGrid {
  if (grid && grid.cols > 0 && grid.rows > 0 && grid.perSheet > 0) return grid;
  return DEFAULT_ATLAS_GRID;
}

/**
 * 第 wordIndex 个词（从 1 开始）落在第几张图集的第几格。
 * atlases 为空时返回空 src，调用方可自行显示占位。
 */
export function resolveAtlasCell(
  wordIndex: number,
  atlases: string[],
  grid?: AtlasGrid | null,
): { src: string; index: number; cols: number; rows: number } {
  const g = safeGrid(grid);
  const idx = Math.max(1, Math.floor(wordIndex));
  const sheetIdx = Math.floor((idx - 1) / g.perSheet);
  const localIndex = ((idx - 1) % g.perSheet) + 1;
  return { src: atlases[sheetIdx] ?? atlases[0] ?? "", index: localIndex, cols: g.cols, rows: g.rows };
}

/** 从第 1 格到第 index 格的背景定位（百分比写法，直接给 background-position 用） */
export function atlasCellPosition(index: number, cols: number, rows: number): { x: number; y: number } {
  const col = (index - 1) % cols;
  const row = Math.floor((index - 1) / cols) % rows;
  return {
    x: cols > 1 ? (col / (cols - 1)) * 100 : 0,
    y: rows > 1 ? (row / (rows - 1)) * 100 : 0,
  };
}
