/**
 * @description 分类信息接口参数
 */
export interface ClassInfo {
  classId: number;
  classCode?: string;
  className: string;
  classType?: number | null;
  classDesc?: string | null;
  count?: number;
}
