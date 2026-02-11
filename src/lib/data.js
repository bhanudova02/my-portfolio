import HeroImage from "../assets/hero.png";
import HeroAltImage from "../assets/hero-1.jpg";
import PromoGridImage from "../assets/section_img/PromotionalGridSection.png";

const demoLiquidCode = `
{% schema %}
{
  "name": "Demo Section",
  "settings": [
    {
      "type": "text",
      "id": "title",
      "label": "Heading",
      "default": "Build your next Shopify block"
    }
  ],
  "presets": [
    {
      "name": "Demo Section"
    }
  ]
}
{% endschema %}

<section class="demo-section">
  <h2>{{ section.settings.title }}</h2>
</section>
`;

export const FeaturedSectionData = [
  {
    imgSrc: PromoGridImage,
    title: "Promotional Grid Section",
    fileName: "promotional-grid-section.liquid",
    mianCode: demoLiquidCode,
  },
  {
    imgSrc: HeroImage,
    title: "Image Banner Split",
    fileName: "image-banner-split.liquid",
    mianCode: demoLiquidCode,
  },
  {
    imgSrc: HeroAltImage,
    title: "Collection Highlights",
    fileName: "collection-highlights.liquid",
    mianCode: demoLiquidCode,
  },
];

export const categoryDemoCards = {
  "hero-sections": [
    {
      imgSrc: HeroImage,
      title: "Classic Hero Banner",
      fileName: "classic-hero-banner.liquid",
      mianCode: demoLiquidCode,
    },
    {
      imgSrc: HeroAltImage,
      title: "Split Hero CTA",
      fileName: "split-hero-cta.liquid",
      mianCode: demoLiquidCode,
    },
  ],
  carousels: [
    {
      imgSrc: HeroImage,
      title: "Featured Product Carousel",
      fileName: "featured-product-carousel.liquid",
      mianCode: demoLiquidCode,
    },
    {
      imgSrc: HeroAltImage,
      title: "Brand Stories Slider",
      fileName: "brand-stories-slider.liquid",
      mianCode: demoLiquidCode,
    },
  ],
  headers: [
    {
      imgSrc: HeroImage,
      title: "Transparent Header",
      fileName: "transparent-header.liquid",
      mianCode: demoLiquidCode,
    },
    {
      imgSrc: HeroAltImage,
      title: "Mega Menu Header",
      fileName: "mega-menu-header.liquid",
      mianCode: demoLiquidCode,
    },
  ],
  grids: [
    {
      imgSrc: HeroImage,
      title: "Product Feature Grid",
      fileName: "product-feature-grid.liquid",
      mianCode: demoLiquidCode,
    },
    {
      imgSrc: HeroAltImage,
      title: "Collection Masonry Grid",
      fileName: "collection-masonry-grid.liquid",
      mianCode: demoLiquidCode,
    },
  ],
  gallery: [
    {
      imgSrc: HeroAltImage,
      title: "Lifestyle Gallery",
      fileName: "lifestyle-gallery.liquid",
      mianCode: demoLiquidCode,
    },
    {
      imgSrc: HeroImage,
      title: "Instagram Gallery",
      fileName: "instagram-gallery.liquid",
      mianCode: demoLiquidCode,
    },
  ],
};
