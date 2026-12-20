/**
 * @description 标签信息接口参数
 */
export interface TagInfo {
  tagId: number;
  tagName: string;
  classType?: number | null;
  tagDesc?: string | null;
}
