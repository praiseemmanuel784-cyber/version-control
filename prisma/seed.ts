import { PrismaClient, PostType } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

const SAMPLE_USERS = [
  { name: 'Alice', username: 'alice', email: 'alice@test.com', bio: 'Full-stack developer & coffee lover' },
  { name: 'Bob', username: 'bob', email: 'bob@test.com', bio: 'UI/UX designer & photographer' },
  { name: 'Charlie', username: 'charlie', email: 'charlie@test.com', bio: 'DevOps engineer & open source contributor' },
];

const SAMPLE_POSTS = [
  { content: 'Just shipped a new feature! The team crushed it this sprint. 🚀', authorEmail: 'alice@test.com' },
  { content: 'Beautiful morning for a walk in the park. Nature never disappoints.', authorEmail: 'bob@test.com' },
  { content: 'Hot take: TypeScript is the best thing to happen to JavaScript. Fight me.', authorEmail: 'charlie@test.com' },
  { content: 'Finally got around to reading "Designing Data-Intensive Applications". Mind = blown 🤯', authorEmail: 'alice@test.com' },
  { content: 'Deployed to production on a Friday. Living on the edge. 😎', authorEmail: 'charlie@test.com' },
  { content: 'Just finished a 5k run! New personal best. Consistency is key 💪', authorEmail: 'bob@test.com' },
  { content: 'Anyone else think React Server Components are the future? Game changer for sure.', authorEmail: 'alice@test.com' },
  { content: 'Working on a new side project. Building a feed app with Next.js 16. So far so good!', authorEmail: 'charlie@test.com' },
  { content: 'The sunset today was incredible. Sometimes you just need to stop and appreciate the moment.', authorEmail: 'bob@test.com' },
  { content: 'Pro tip: always write tests before code. Your future self will thank you.', authorEmail: 'alice@test.com' },
  { content: 'Just discovered Tailwind CSS v4. The new CSS-first config is a game changer.', authorEmail: 'charlie@test.com' },
  { content: 'Coffee + code = productivity. The eternal equation.', authorEmail: 'bob@test.com' },
];

const REEL_VIDEOS = [
  {
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    content: 'Sunset vibes at the beach 🌅',
  },
  {
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    content: 'Morning coffee ritual ☕',
  },
  {
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    content: 'City lights at night 🌃',
  },
  {
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    content: 'Road trip adventures 🚗',
  },
];

async function main() {
  const existingUsers = await prisma.user.findMany();
  let users = existingUsers;

  if (users.length === 0) {
    const password = await hash('password123', 12);

    for (const u of SAMPLE_USERS) {
      const user = await prisma.user.create({
        data: {
          name: u.name,
          username: u.username,
          email: u.email,
          password,
          bio: u.bio,
        },
      });
      users.push(user);
      console.log(`Created user ${user.username}`);
    }
  } else {
    console.log(`Found ${users.length} existing users, skipping user creation.`);
  }

  const existingPosts = await prisma.post.findMany({ where: { type: PostType.POST } });
  if (existingPosts.length === 0) {
    for (const p of SAMPLE_POSTS) {
      const author = users.find((u) => u.email === p.authorEmail) ?? users[0];
      await prisma.post.create({
        data: {
          authorId: author.id,
          type: PostType.POST,
          content: p.content,
        },
      });
      console.log(`Created post: "${p.content.slice(0, 40)}..."`);
    }
  } else {
    console.log(`Found ${existingPosts.length} existing posts, skipping post creation.`);
  }

  for (let i = 0; i < REEL_VIDEOS.length; i++) {
    const user = users[i % users.length];
    const reel = REEL_VIDEOS[i];

    const exists = await prisma.post.findFirst({
      where: { video: reel.url },
    });

    if (exists) {
      console.log(`Reel with video ${reel.url} already exists, skipping.`);
      continue;
    }

    await prisma.post.create({
      data: {
        authorId: user.id,
        type: PostType.REEL,
        content: reel.content,
        video: reel.url,
      },
    });

    console.log(`Created reel for ${user.username}: ${reel.content}`);
  }

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
