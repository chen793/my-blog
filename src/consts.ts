export const SITE_TITLE = "我的手记";
export const SITE_DESCRIPTION = "日常随记、图片记录、学习笔记与兴趣爱好";

export interface SubCategory {
  slug: string;
  name: string;
  value: string;
}

export interface CategoryItem {
  slug: string;
  name: string;
  mode: "month" | "sub";
  children?: readonly SubCategory[];
}

export const CATEGORIES: readonly CategoryItem[] = [
  { slug: "diary", name: "日常随记", mode: "month" },
  { slug: "photos", name: "图片记录", mode: "month" },
  {
    slug: "notes",
    name: "学习笔记",
    mode: "sub",
    children: [
      { slug: "smps-debug", name: "开关电源调试", value: "学习笔记 / 开关电源调试" },
      { slug: "smps-design", name: "开关电源设计", value: "学习笔记 / 开关电源设计" },
      { slug: "smps-12v5a", name: "12V5A开关电源设计", value: "学习笔记 / 12V5A开关电源设计" },
      { slug: "loop-compensation", name: "环路补偿设计", value: "学习笔记 / 环路补偿设计" },
    ],
  },
  {
    slug: "hobbies",
    name: "兴趣爱好",
    mode: "sub",
    children: [
      { slug: "astronomy", name: "星空", value: "兴趣爱好 / 星空" },
      { slug: "cars", name: "汽车", value: "兴趣爱好 / 汽车" },
      { slug: "games", name: "游戏", value: "兴趣爱好 / 游戏" },
    ],
  },
  { slug: "reading", name: "书影摘录", mode: "month" },
  { slug: "daydreams", name: "白日梦话", mode: "month" },
  { slug: "resources", name: "资料 / PDF", mode: "month" },
];

export function resolveCategory(raw?: string) {
  let val = (raw || "日常随记").trim();
  if (val === "学习笔记 / 开关电源" || val === "开关电源") {
    val = "学习笔记 / 开关电源调试";
  }
  for (const cat of CATEGORIES) {
    if (cat.children) {
      for (const sub of cat.children) {
        if (val === sub.value || val === sub.name || val === sub.slug) {
          return { cat, sub };
        }
      }
    }
    if (val === cat.name || val === cat.slug) {
      return { cat, sub: cat.children ? cat.children[0] : undefined };
    }
  }
  return { cat: CATEGORIES[0], sub: undefined };
}
