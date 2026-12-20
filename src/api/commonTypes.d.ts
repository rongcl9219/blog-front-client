export interface Pagination {
  page: number;
  pageSize: number;
}

export interface CommentItem {
  commentId: number | string;
  userName: string;
  parentCommentId?: number | string | null;
  parentCommentUserName?: string | null;
  replyCommentId?: number | string | null;
  replyCommentUserName?: string | null;
  content: string | null;
  commentLevel?: number;
  createDate: string;
  children?: Array<CommentItem>;
}

export interface AddCommentParams {
  userName: string;
  content: string;
  articleId: string;
  commentLevel?: number;
  parentCommentId?: number | string;
  parentCommentUserName?: string;
  replyCommentId?: number | string;
  replyCommentUserName?: string;
}
