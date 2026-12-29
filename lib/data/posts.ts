/**
 * 총학생회 인스타그램 게시물 원문. 공지와 제휴 상세에 사진과 글을 그대로 보여 준다.
 * 새 게시물은 posts.json에 글을 넣고, 사진을 public/images/posts/<slug>/1.webp부터 차례로 넣는다.
 */
import data from './posts.json';

export type Post = { url: string; date: string; images: number; width: number; height: number; text: string };

export const POSTS: Record<string, Post> = data;
