insert into blogs (slug, title, excerpt, tag, read_time, published_date, image_url, content) values
(
  'custom-shopify-sections-faster',
  'How To Add Custom Shopify Sections Faster',
  'A simple workflow to build and reuse custom Liquid sections in less time.',
  'Guides',
  '5 min read',
  '2026-02-11',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  '["Start with one reusable section layout and keep your schema clean and focused.","Use clear naming for settings and blocks so future updates are easier.","Test quickly in the theme editor, then duplicate the section pattern for similar use cases."]'::jsonb
),
(
  'clean-liquid-section-structure',
  'Best Practices For Clean Liquid Section Structure',
  'Organize your schema, settings, and markup so your sections stay maintainable.',
  'Development',
  '7 min read',
  '2026-02-10',
  'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
  '["Keep schema labels short and descriptive for merchants.","Split complex markup into small, readable blocks.","Group related settings and avoid duplicated control fields when possible."]'::jsonb
)
on conflict (slug) do nothing;

insert into category_cards (category_id, title, file_name, main_code, image_url)
select c.id, t.title, t.file_name, t.main_code, t.image_url
from (
  values
    ('hero-sections', 'Classic Hero Banner', 'classic-hero-banner.liquid', '{% schema %}{"name":"Classic Hero"}{% endschema %}', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80'),
    ('hero-sections', 'Split Hero CTA', 'split-hero-cta.liquid', '{% schema %}{"name":"Split Hero"}{% endschema %}', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'),
    ('carousels', 'Featured Product Carousel', 'featured-product-carousel.liquid', '{% schema %}{"name":"Product Carousel"}{% endschema %}', 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80'),
    ('headers', 'Mega Menu Header', 'mega-menu-header.liquid', '{% schema %}{"name":"Mega Menu Header"}{% endschema %}', 'https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?auto=format&fit=crop&w=1200&q=80'),
    ('grids', 'Product Feature Grid', 'product-feature-grid.liquid', '{% schema %}{"name":"Feature Grid"}{% endschema %}', 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80'),
    ('gallery', 'Lifestyle Gallery', 'lifestyle-gallery.liquid', '{% schema %}{"name":"Lifestyle Gallery"}{% endschema %}', 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80')
) as t(slug, title, file_name, main_code, image_url)
join categories c on c.slug = t.slug
where not exists (
  select 1 from category_cards cc
  where cc.category_id = c.id and cc.title = t.title
);
