import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { blogsData, blogCategories, getRelatedBlogs, searchBlogs } from '../src/data/blogs';
import { calculateReadingTime } from '../src/lib/blogReadingTime';
import { getBlogArticleSeo } from '../src/lib/blogSeo';
import { projectsData } from '../src/data/projects';

test('all 30 articles have unique routes and metadata, valid covers, categories and related links', () => {
 assert.equal(blogsData.length,30); assert.equal(blogCategories.length,5);
 for(const key of ['slug','seoTitle','seoDescription'] as const) assert.equal(new Set(blogsData.map(b=>b[key])).size,30);
 for(const blog of blogsData){
  assert.ok(blogCategories.some(c=>c.id===blog.categoryId));
  assert.ok(blog.coverImage && existsSync(`public${blog.coverImage}`));
  assert.ok(blog.coverImageAlt.trim());
  assert.equal(blog.readingTime,calculateReadingTime(blog));
  assert.ok(getRelatedBlogs(blog.slug).every(b=>b.slug!==blog.slug));
  assert.ok(blog.relatedBlogSlugs.every(slug=>blogsData.some(b=>b.slug===slug)));
  const schema=getBlogArticleSeo(blog).structuredData[0];
  assert.equal(schema.datePublished,blog.publishedAt);
 }
});
test('reading time handles empty, list and FAQ text rather than stored estimates',()=>{
 assert.equal(calculateReadingTime({content:[],faqs:[]}),1);
 assert.equal(calculateReadingTime({content:[{type:'list',items:['word '.repeat(201)]}],faqs:[]}),2);
 assert.equal(calculateReadingTime({content:[],faqs:[{question:'word '.repeat(200),answer:'one'}]}),2);
 assert.equal(searchBlogs('  WHATSAPP ').length>0,true);
 assert.equal(searchBlogs('no-such-topic-937').length,0);
});
test('production sitemap contains current projects and all blog routes with crawlable content',()=>{
 const sitemap=readFileSync('dist/sitemap.xml','utf8');
 assert.ok(!sitemap.includes('-template'));
 for(const project of projectsData) assert.ok(sitemap.includes(`/work/${project.slug}`));
 for(const route of ['/blogs',...blogCategories.map(c=>`/blogs/category/${c.slug}`),...blogsData.map(b=>`/blogs/${b.slug}`)]){
  assert.ok(sitemap.includes(route));
  const html=readFileSync(`dist${route}.html`,'utf8');
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.equal((html.match(/name="description"/g)||[]).length,1);
  assert.equal((html.match(/property="og:image"/g)||[]).length,1);
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
  assert.ok(!html.includes('Loading page'));
 }
});
