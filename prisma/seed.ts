import { PrismaClient, PostType } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

const SAMPLE_USERS = [
  { name: 'Alice', username: 'alice', email: 'alice@test.com', bio: 'Full-stack developer & coffee lover' },
  { name: 'Bob', username: 'bob', email: 'bob@test.com', bio: 'UI/UX designer & photographer' },
  { name: 'Charlie', username: 'charlie', email: 'charlie@test.com', bio: 'DevOps engineer & open source contributor' },
  { name: 'Diana', username: 'diana', email: 'diana@test.com', bio: 'Product manager & yoga enthusiast 🧘' },
  { name: 'Eve', username: 'eve', email: 'eve@test.com', bio: 'Data scientist & chess player ♟️' },
  { name: 'Frank', username: 'frank', email: 'frank@test.com', bio: 'Mobile dev & mountain biker 🚵' },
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
  { content: 'Spent the weekend hiking in the mountains. Nature is the best reset 🏔️', authorEmail: 'diana@test.com' },
  { content: 'Just finished a 30-day yoga challenge! Feeling so much stronger 🧘‍♀️', authorEmail: 'diana@test.com' },
  { content: 'Built a neural net from scratch. Surprisingly simpler than I thought! 🤖', authorEmail: 'eve@test.com' },
  { content: 'Found an amazing coffee shop with the best latte art near my place ☕🎨', authorEmail: 'eve@test.com' },
  { content: 'Hit a new PR on the trail today — 15 miles on singletrack! 🚵‍♂️', authorEmail: 'frank@test.com' },
  { content: 'Kotlin Multiplatform is seriously underrated. Sharing logic everywhere is magic ✨', authorEmail: 'frank@test.com' },
];

const CATEGORY_POSTS = [
  { content: 'That moment when your code works on the first try — absolute cinema 🎭', authorEmail: 'diana@test.com', category: 'comedy' },
  { content: 'Me explaining to my boss why the deadline needs "just one more week" 😅', authorEmail: 'eve@test.com', category: 'comedy' },
  { content: 'POV: You deploy on a Friday and nothing breaks 🤯', authorEmail: 'frank@test.com', category: 'comedy' },
  { content: 'Sunday league goal with my friends! Felt like Messi out there ⚽🔥', authorEmail: 'alice@test.com', category: 'sport' },
  { content: 'New PR on my 5k — 21:32! Consistency really pays off 🏃‍♂️💪', authorEmail: 'bob@test.com', category: 'sport' },
  { content: 'Basketball 3-pointer streak today — 8 in a row from downtown 🏀🎯', authorEmail: 'charlie@test.com', category: 'sport' },
  { content: 'Just discovered this indie band and I cannot stop listening 🎸🔥', authorEmail: 'diana@test.com', category: 'music' },
  { content: 'Late night jazz and a glass of wine — perfect vibe 🎷🍷', authorEmail: 'eve@test.com', category: 'music' },
  { content: 'Learning piano for 3 months now. Finally played my first full song! 🎹🎵', authorEmail: 'frank@test.com', category: 'music' },
];

const CATEGORY_REELS = [
  { url: 'https://assets.mixkit.co/videos/44449/44449-720.mp4', content: 'Smooth basketball finish at the hoop 🏀', category: 'sport' },
  { url: 'https://assets.mixkit.co/videos/44464/44464-720.mp4', content: 'Intense one-on-one basketball match 🔥', category: 'sport' },
  { url: 'https://assets.mixkit.co/videos/4176/4176-720.mp4', content: 'Street basketball in the park 🏀', category: 'sport' },
  { url: 'https://assets.mixkit.co/videos/43497/43497-720.mp4', content: 'Soccer player scores with style ⚽', category: 'sport' },
  { url: 'https://assets.mixkit.co/videos/42307/42307-720.mp4', content: 'Funny dancing girl social media ad 😂', category: 'comedy' },
  { url: 'https://assets.mixkit.co/active_storage/video_items/100291/1722633093/100291-video-720.mp4', content: 'Couple laughing at a comedy movie 🍿', category: 'comedy' },
  { url: 'https://assets.mixkit.co/videos/3273/3273-720.mp4', content: 'Guitarist rocking out with the band 🎸', category: 'music' },
  { url: 'https://assets.mixkit.co/videos/485/485-720.mp4', content: 'Rock band live on stage with lights 🎤', category: 'music' },
  { url: 'https://assets.mixkit.co/videos/5121/5121-720.mp4', content: 'Pop-rock band performing a song 🎶', category: 'music' },
  { url: 'https://assets.mixkit.co/videos/479/479-720.mp4', content: 'Guitarist playing on stage solo 🎸', category: 'music' },
];

const REEL_VIDEOS = [
  {
    url: 'https://assets.mixkit.co/videos/2213/2213-720.mp4',
    content: 'Waterfall cascading through a lush forest 🌿',
  },
  {
    url: 'https://assets.mixkit.co/videos/44400/44400-720.mp4',
    content: 'Gentle waves washing onto golden sand 🌊',
  },
  {
    url: 'https://assets.mixkit.co/videos/41576/41576-720.mp4',
    content: 'Curving highway through mountain ranges 🏔️',
  },
  {
    url: 'https://assets.mixkit.co/videos/4406/4406-720.mp4',
    content: 'Small shark gliding through crystal water 🦈',
  },
  {
    url: 'https://assets.mixkit.co/videos/4075/4075-720.mp4',
    content: 'Sunlit countryside meadow with wildflowers 🌼',
  },
  {
    url: 'https://assets.mixkit.co/videos/4119/4119-720.mp4',
    content: 'Stunning golden sunset over the sea 🌅',
  },
  {
    url: 'https://assets.mixkit.co/videos/1610/1610-720.mp4',
    content: 'Stars drifting slowly through deep space ✨',
  },
  {
    url: 'https://assets.mixkit.co/active_storage/video_items/100228/1721863931/100228-video-720.mp4',
    content: 'Sunset reflected in a car side mirror 🚗',
  },
  {
    url: 'https://assets.mixkit.co/videos/40094/40094-720.mp4',
    content: 'Jeep speeding across the desert dunes 🏜️',
  },
  {
    url: 'https://assets.mixkit.co/videos/41801/41801-720.mp4',
    content: 'Armed mercenary clearing a dark building 🔫',
  },
  {
    url: 'https://assets.mixkit.co/active_storage/video_items/100138/1720823016/100138-video-720.mp4',
    content: 'Cinematic chess pieces ready for battle ♟️',
  },
  {
    url: 'https://assets.mixkit.co/videos/49878/49878-720.mp4',
    content: 'Aerial flyover of a dazzling city at night 🌃',
  },
  {
    url: 'https://assets.mixkit.co/videos/5008/5008-720.mp4',
    content: 'Turquoise bay sparkling from above 💙',
  },
  {
    url: 'https://assets.mixkit.co/videos/44370/44370-720.mp4',
    content: 'Flying over the sea during golden hour 🌅',
  },
  {
    url: 'https://assets.mixkit.co/videos/41389/41389-720.mp4',
    content: 'Road winding through fields and hills 🛣️',
  },
  {
    url: 'https://assets.mixkit.co/videos/42343/42343-720.mp4',
    content: 'Fast movement through city streets at night 🌆',
  },
  {
    url: 'https://assets.mixkit.co/videos/41366/41366-720.mp4',
    content: 'Arid desert landscape glowing at sunset 🔥',
  },
  {
    url: 'https://assets.mixkit.co/videos/41537/41537-720.mp4',
    content: 'Curvy road winding through a green hill 🌄',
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
      where: { video: reel.url, content: reel.content },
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

  for (const cp of CATEGORY_POSTS) {
    const author = users.find((u) => u.email === cp.authorEmail) ?? users[0];
    const exists = await prisma.post.findFirst({
      where: { content: cp.content, type: PostType.POST },
    });
    if (exists) {
      await prisma.post.update({ where: { id: exists.id }, data: { category: cp.category } });
      console.log(`Tagged post with category "${cp.category}": "${cp.content.slice(0, 40)}..."`);
      continue;
    }
    await prisma.post.create({
      data: {
        authorId: author.id,
        type: PostType.POST,
        content: cp.content,
        category: cp.category,
      },
    });
    console.log(`Created ${cp.category} post: "${cp.content.slice(0, 40)}..."`);
  }

  for (const cr of CATEGORY_REELS) {
    const user = users[Math.floor(Math.random() * users.length)];
    const exists = await prisma.post.findFirst({
      where: { video: cr.url, content: cr.content, type: PostType.REEL },
    });
    if (exists) {
      await prisma.post.update({ where: { id: exists.id }, data: { category: cr.category } });
      console.log(`Tagged reel with category "${cr.category}": "${cr.content.slice(0, 40)}..."`);
      continue;
    }
    await prisma.post.create({
      data: {
        authorId: user.id,
        type: PostType.REEL,
        content: cr.content,
        video: cr.url,
        category: cr.category,
      },
    });
    console.log(`Created ${cr.category} reel: "${cr.content.slice(0, 40)}..."`);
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
