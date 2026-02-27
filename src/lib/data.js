import { Announcement_Bar_Slider, Custom_Hero_Banner, CategorySlider, CustomCatGrid, CustomUSPOfferSection} from "./sections_code";
import AnnouncementImg from "../assets/cards_img/Announcement_Card.png";
import CarouselImg from "../assets/cards_img/Carousel_Card.png";
import ShopByCategory from "../assets/cards_img/ShopByCategory.png";
import Custom_Cat_Grid from "../assets/cards_img/Custom_Cat_Grid.png";
import Custom_Usp_Offer_Section from "../assets/cards_img/CustomUspOfferSection.png";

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
    imgSrc: CarouselImg,
    title: "Hero Banner Slider",
    fileName: "custom-hero-banner.liquid",
    mianCode: Custom_Hero_Banner,
  },
  {
    imgSrc: AnnouncementImg,
    title: "Announcement Bar Slider",
    fileName: "announcement-bar-slider.liquid",
    mianCode: Announcement_Bar_Slider,
  },
  {
    imgSrc: ShopByCategory,
    title: "Category Slider Section",
    fileName: "category_slider.liquid",
    mianCode: CategorySlider,
  },
   {
    imgSrc: Custom_Cat_Grid,
    title: "Custom Cat Grid",
    fileName: "custom-cat-grid.liquid",
    mianCode: CustomCatGrid,
  },
  {
    imgSrc: Custom_Usp_Offer_Section,
    title: "USP Offer Section",
    fileName: "custom-usp-section.liquid",
    mianCode: CustomUSPOfferSection,
  },
];

export const categoryDemoCards = {
  "hero-sections": [
    {
      imgSrc: CarouselImg,
      title: "Classic Hero Banner",
      fileName: "classic-hero-banner.liquid",
      mianCode: demoLiquidCode,
    },
    {
      imgSrc: CarouselImg,
      title: "Split Hero CTA",
      fileName: "split-hero-cta.liquid",
      mianCode: demoLiquidCode,
    },
  ],
  carousels: [
    {
      imgSrc: CarouselImg,
      title: "Featured Product Carousel",
      fileName: "featured-product-carousel.liquid",
      mianCode: demoLiquidCode,
    },
    {
      imgSrc: CarouselImg,
      title: "Brand Stories Slider",
      fileName: "brand-stories-slider.liquid",
      mianCode: demoLiquidCode,
    },
  ],
  headers: [
    {
      imgSrc: CarouselImg,
      title: "Transparent Header",
      fileName: "transparent-header.liquid",
      mianCode: demoLiquidCode,
    },
    {
      imgSrc: CarouselImg,
      title: "Mega Menu Header",
      fileName: "mega-menu-header.liquid",
      mianCode: demoLiquidCode,
    },
  ],
  grids: [
    {
      imgSrc: CarouselImg,
      title: "Product Feature Grid",
      fileName: "product-feature-grid.liquid",
      mianCode: demoLiquidCode,
    },
    {
      imgSrc: CarouselImg,
      title: "Collection Masonry Grid",
      fileName: "collection-masonry-grid.liquid",
      mianCode: demoLiquidCode,
    },
  ],
  gallery: [
    {
      imgSrc: CarouselImg,
      title: "Lifestyle Gallery",
      fileName: "lifestyle-gallery.liquid",
      mianCode: demoLiquidCode,
    },
    {
      imgSrc: CarouselImg,
      title: "Instagram Gallery",
      fileName: "instagram-gallery.liquid",
      mianCode: demoLiquidCode,
    },
  ],
};



