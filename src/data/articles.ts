export type ContentBlock =
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'h2';
      text: string;
    }
  | {
      type: 'h3';
      text: string;
    }
  | {
      type: 'list';
      ordered?: boolean;
      items: string[];
    }
  | {
      type: 'blockquote';
      text: string;
      citation?: string;
    }
  | {
      type: 'callout';
      label?: string;
      text: string;
    };

export interface Article {
  id: string;
  slug: string;
  title: string;
  /** Display date string shown in uppercase mono, e.g. "DEC 30, 2026" */
  date: string;
  /** ISO date string used for automatic newest-first sorting, e.g. "2026-12-30" */
  isoDate: string;
  readTime: string;
  category: string;
  tags?: string[];
  excerpt: string;
  /** Optional cover image URL. Hidden automatically when omitted or empty. */
  coverImage?: string;
  content: ContentBlock[];
}

/**
 * Add new articles by appending an object to this array.
 * Articles are automatically sorted newest-first by `isoDate` via `getSortedArticles()`.
 */
export const articles: Article[] = [
  {
    id: 'article-01',
    slug: 'lorem-ipsum-dolor-sit-amet-consectetur-adipiscing-elit',
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod',
    date: 'DEC 30, 2026',
    isoDate: '2026-12-30',
    readTime: '7 min read',
    category: 'AGENTIC UX',
    tags: ['AGENTIC UX', 'CONTROL MODELS', 'NON-DETERMINISM'],
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    content: [
      {
        type: 'paragraph',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      },
      {
        type: 'paragraph',
        text: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
      },
      {
        type: 'h2',
        text: 'Sed ut perspiciatis unde omnis iste natus error',
      },
      {
        type: 'paragraph',
        text: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.',
      },
      {
        type: 'blockquote',
        text: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur quis autem vel eum iure reprehenderit.',
        citation: 'Lorem Ipsum — Placeholder Note',
      },
      {
        type: 'h3',
        text: 'Quis autem vel eum iure reprehenderit qui in ea',
      },
      {
        type: 'paragraph',
        text: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
          'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        ],
      },
      {
        type: 'callout',
        label: 'EDITORIAL NOTE',
        text: 'Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.',
      },
      {
        type: 'h2',
        text: 'Temporibus autem quibusdam et aut officiis debitis',
      },
      {
        type: 'paragraph',
        text: 'Omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.',
      },
      {
        type: 'paragraph',
        text: 'Donec sollicitudin molestie malesuada. Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Pellentesque in ipsum id orci porta dapibus.',
      },
    ],
  },
  {
    id: 'article-02',
    slug: 'curabitur-non-nulla-sit-amet-nisl-tempus-convallis',
    title: 'Curabitur non nulla sit amet nisl tempus convallis quis ac lectus',
    date: 'DEC 23, 2026',
    isoDate: '2026-12-23',
    readTime: '6 min read',
    category: 'DATA COMPLEXITY',
    tags: ['DATA COMPLEXITY', 'HIERARCHY', 'SYSTEM DESIGN'],
    excerpt:
      'Praesent sapien massa, convallis a pellentesque nec, egestas non nisi. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla quis lorem ut libero malesuada feugiat.',
    content: [
      {
        type: 'paragraph',
        text: 'Praesent sapien massa, convallis a pellentesque nec, egestas non nisi. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla quis lorem ut libero malesuada feugiat. Proin eget tortor risus. Curabitur aliquet quam id dui posuere blandit.',
      },
      {
        type: 'h2',
        text: 'Vivamus suscipit tortor eget felis porttitor volutpat',
      },
      {
        type: 'paragraph',
        text: 'Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Donec velit neque, auctor sit amet aliquam vel, ullamcorper sit amet ligula. Nulla porttitor accumsan tincidunt.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Pellentesque in ipsum id orci porta dapibus. Quisque velit nisi, pretium ut lacinia in, elementum id enim.',
          'Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Lorem ipsum dolor sit amet.',
          'Cras ultricies ligula sed magna dictum porta. Donec rutrum congue leo eget malesuada.',
        ],
      },
      {
        type: 'h3',
        text: 'Nulla quis lorem ut libero malesuada feugiat',
      },
      {
        type: 'paragraph',
        text: 'Donec sollicitudin molestie malesuada. Sed porttitor lectus nibh. Proin eget tortor risus. Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a.',
      },
      {
        type: 'blockquote',
        text: 'Quisque velit nisi, pretium ut lacinia in, elementum id enim. Vivamus suscipit tortor eget felis porttitor volutpat, pellentesque in ipsum id orci porta dapibus.',
      },
      {
        type: 'callout',
        label: 'KEY TAKEAWAY',
        text: 'Sed porttitor lectus nibh. Nulla porttitor accumsan tincidunt. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus.',
      },
      {
        type: 'h2',
        text: 'Curabitur aliquet quam id dui posuere blandit',
      },
      {
        type: 'paragraph',
        text: 'Donec rutrum congue leo eget malesuada. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ultricies ligula sed magna dictum porta. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Donec velit neque, auctor sit amet aliquam vel, ullamcorper sit amet ligula.',
      },
    ],
  },
  {
    id: 'article-03',
    slug: 'pellentesque-habitant-morbi-tristique-senectus-et-netus',
    title: 'Pellentesque habitant morbi tristique senectus et netus et malesuada fames',
    date: 'DEC 16, 2026',
    isoDate: '2026-12-16',
    readTime: '5 min read',
    category: 'UX ARCHITECTURE',
    tags: ['UX ARCHITECTURE', 'TRUST', 'OVERSIGHT'],
    excerpt:
      'Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu.',
    content: [
      {
        type: 'paragraph',
        text: 'Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo.',
      },
      {
        type: 'h2',
        text: 'Nullam dictum felis eu pede mollis pretium',
      },
      {
        type: 'paragraph',
        text: 'Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus.',
      },
      {
        type: 'blockquote',
        text: 'Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue curabitur ullamcorper ultricies nisi.',
      },
      {
        type: 'h3',
        text: 'Maecenas tempus tellus eget condimentum rhoncus',
      },
      {
        type: 'paragraph',
        text: 'Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus.',
          'Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo.',
          'Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna.',
        ],
      },
      {
        type: 'h2',
        text: 'Sed consequat leo eget bibendum sodales augue',
      },
      {
        type: 'paragraph',
        text: 'Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc.',
      },
    ],
  },
  {
    id: 'article-04',
    slug: 'vestibulum-ante-ipsum-primis-in-faucibus-orci-luctus',
    title: 'Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere',
    date: 'DEC 9, 2026',
    isoDate: '2026-12-09',
    readTime: '8 min read',
    category: 'AGENTIC UX',
    tags: ['AGENTIC UX', 'WORKFLOWS', 'EVALUATION'],
    excerpt:
      'Aliquam erat volutpat. Nam dui mi, tincidunt quis, accumsan porttitor, facilisis luctus, metus. Phasellus ultrices nulla quis nibh. Quisque a lectus. Donec consectetuer ligula vulputate sem tristique cursus.',
    content: [
      {
        type: 'paragraph',
        text: 'Aliquam erat volutpat. Nam dui mi, tincidunt quis, accumsan porttitor, facilisis luctus, metus. Phasellus ultrices nulla quis nibh. Quisque a lectus. Donec consectetuer ligula vulputate sem tristique cursus. Nam nulla quam, gravida non, commodo a, sodales sit amet, nisi.',
      },
      {
        type: 'h2',
        text: 'Pellentesque fermentum dolor aliquam quam lectus',
      },
      {
        type: 'paragraph',
        text: 'Morbi in sem quis dui placerat ornare. Pellentesque odio nisi, euismod in, pharetra a, ultricies in, diam. Sed arcu. Cras consequat. Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu vulputate magna eros eu erat.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Aliquam tincidunt mauris eu risus. Vestibulum auctor dapibus neque.',
          'Nunc dignissim risus id metus. Cras ornare tristique elit.',
          'Vivamus vestibulum nulla nec ante. Praesent placerat risus quis eros.',
          'Fusce pellentesque suscipit nibh. Integer vitae libero ac risus egestas placerat.',
        ],
      },
      {
        type: 'blockquote',
        text: 'Vestibulum commodo felis quis tortor. Ut aliquam sollicitudin leo. Cras iaculis ultricies nulla. Donec quis dui at dolor tempor interdum.',
      },
      {
        type: 'callout',
        label: 'FIELD NOTE',
        text: 'Fusce lobortis lorem at ipsum semper sagittis. Nam convallis pellentesque nisl. Integer malesuada commodo nulla.',
      },
      {
        type: 'h3',
        text: 'Donec quis dui at dolor tempor interdum',
      },
      {
        type: 'paragraph',
        text: 'Vivamus molestie gravida turpis. Cras ornare tristique elit. Vivamus vestibulum nulla nec ante. Praesent placerat risus quis eros. Fusce pellentesque suscipit nibh. Integer vitae libero ac risus egestas placerat.',
      },
      {
        type: 'h2',
        text: 'Nam convallis pellentesque nisl integer malesuada',
      },
      {
        type: 'paragraph',
        text: 'Sed adipiscing ornare risus. Morbi est est, blandit sit amet, sagittis vel, euismod vel, velit. Pellentesque egestas sem. Suspendisse commodo ullamcorper magna. Ut aliquam sollicitudin leo.',
      },
    ],
  },
];

/** Returns all articles sorted strictly newest-first by `isoDate`. */
export function getSortedArticles(list: Article[] = articles): Article[] {
  return [...list].sort((a, b) => {
    const dateDiff = b.isoDate.localeCompare(a.isoDate);
    if (dateDiff !== 0) return dateDiff;
    return b.id.localeCompare(a.id);
  });
}

export function getArticleBySlug(slug: string, list: Article[] = articles): Article | undefined {
  return list.find((article) => article.slug === slug);
}
