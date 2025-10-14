import { Blog } from '@/components/blog';
import { generateBlogPostsDB } from '@/lib/mdx';

export default function BlogPage() {
  const allPosts = generateBlogPostsDB();
  return (
    <div className='pt-32'>
      <Blog buttonText='' tagline='' posts={allPosts} />
    </div>
  );
}
