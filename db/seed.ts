import { db } from './index';
import { Authors, WorkAuthors, Works } from './schema';

async function seed() {
  const existing = await db.select({ id: Works.id }).from(Works).limit(1);
  if (existing.length > 0) {
    console.log('すでにデータが存在するため、seed をスキップしました。');
    return;
  }

  await db.transaction(async (tx) => {
    const [author1, author2, author3] = await tx
      .insert(Authors)
      .values([
        { name: '山田 太郎' },
        { name: '佐藤 花子' },
        { name: '鈴木 一郎' },
      ])
      .returning();

    const [work1, work2] = await tx
      .insert(Works)
      .values([
        {
          title: 'サンプル漫画 A',
          coverUrl: 'https://placehold.jp/500x710.png',
          thumbnailUrl: 'https://placehold.jp/500x710.png',
          serializationStart: '2024-04-01',
          score: 4.5,
        },
        {
          title: 'サンプル漫画 B',
          coverUrl: 'https://placehold.jp/500x710.png',
          thumbnailUrl: 'https://placehold.jp/500x710.png',
          serializationStart: '2022-01-15',
          serializationEnd: '2025-03-31',
          score: 4.25,
        },
      ])
      .returning();

    await tx.insert(WorkAuthors).values([
      // 1作品に1人の著者
      { workId: work1.id, authorId: author1.id, role: '著者' },
      // 1作品に複数人（原作・作画）のパターン
      { workId: work2.id, authorId: author2.id, role: '原作' },
      { workId: work2.id, authorId: author3.id, role: '作画' },
    ]);
  });

  console.log('seed が完了しました！');
}

seed()
  .then(() => {
    process.exit(0);
  })
  .catch((err) => {
    console.error('seed に失敗しました:', err);
    process.exit(1);
  });
