import { Pagination } from '@/api/commonTypes'
import type { ClassInfo } from '@/api/class/types'
import type { TagInfo } from '@/api/tag/types'

/**
 * 文章列表接口参数
 */
export interface ArticleList extends Pagination {
  query?: string;
  classType?: string;
  tagType?: string;
  articleStatus?: number;
}

/**
 * 文章封面信息
 */
export interface ArticleCoverInfo {
  key: string;
  url: string;
}

/**
 * 文章信息接口参数
 */
export interface ArticleInfo {
  articleId?: string;
  articleTitle: string;
  articleSubtitle?: string | null;
  articleKeyword?: string | null;
  articleInfo: string | null;
  articleCover?: string | null;
  articleCoverInfo?: ArticleCoverInfo;
  classType: string | number[];
  tagType: string | number[];
  isDelete?: number;
  createDate?: string;
  classTypeList?: Array<ClassInfo>;
  tagTypeList?: Array<TagInfo>;
}

/**
 * 文章内容接口返回
 */
export interface ArticleContent {
  articleId: string;
  articleContent: string | null;
}
