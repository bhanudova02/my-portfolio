export const Custom_Hero_Banner = `
    {% assign section_id = section.id %}

{%- style -%}
.hero-banner-{{ section_id }} {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: {{ section.settings.bg_color }};
  z-index: 1; /* Lower container z-index */
}

.hero-slider-{{ section_id }} {
  display: flex;
  transition: transform 500ms ease-in-out;
  touch-action: pan-y;
  height: {% if section.settings.image_1 == blank and section.settings.image_2 == blank and section.settings.image_3 == blank %}400px{% elsif section.settings.full_height_mobile %}100%{% else %}{{ section.settings.image_height_mobile }}px{% endif %};
}

@media (min-width: 750px) {
  .hero-slider-{{ section_id }} {
    height: {% if section.settings.image_1 == blank and section.settings.image_2 == blank and section.settings.image_3 == blank %}400px{% elsif section.settings.full_height_tablet %}100%{% else %}{{ section.settings.image_height_tablet }}px{% endif %};
  }
}

@media (min-width: 1024px) {
  .hero-slider-{{ section_id }} {
    height: {% if section.settings.image_1 == blank and section.settings.image_2 == blank and section.settings.image_3 == blank %}400px{% elsif section.settings.full_height_desktop %}100%{% else %}{{ section.settings.image_height_desktop }}px{% endif %};
  }
}

.hero-slide-{{ section_id }} {
  min-width: 100%;
  flex-shrink: 0;
  position: relative;
}

.hero-slide-{{ section_id }} img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  display: block;
}

/* SKELETON UI */
.hero-sk-wrapper-{{ section_id }} {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 20px;
}

.sk-pulse-{{ section_id }} {
  background: #e0e0e0;
  border-radius: 4px;
  animation: heroSkPulse 1.8s infinite ease-in-out;
}

@keyframes heroSkPulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

/* ARROW NAVIGATION - REDUCED Z-INDEX */
.hero-nav-{{ section_id }} {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0,0,0,0.6);
  color: white;
  border: none;
  border-radius: 9999px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 5; /* Reduced from 10 to avoid dominating header */
  padding: 8px;
  transition: background 0.3s;
}

.hero-nav-{{ section_id }} svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  width: {{ section.settings.arrow_size_mobile }}px;
  height: {{ section.settings.arrow_size_mobile }}px;
}

@media (min-width: 750px) {
  .hero-nav-{{ section_id }} svg { width: {{ section.settings.arrow_size_tablet }}px; height: {{ section.settings.arrow_size_tablet }}px; }
}

@media (min-width: 1024px) {
  .hero-nav-{{ section_id }} svg { width: {{ section.settings.arrow_size_desktop }}px; height: {{ section.settings.arrow_size_desktop }}px; }
}

.prev-{{ section_id }} { left: 15px; }
.next-{{ section_id }} { right: 15px; }

/* PROGRESS DOTS */
.hero-dots-{{ section_id }} {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  background: rgba(0,0,0,0.25);
  backdrop-filter: blur(8px);
  padding: 6px 12px;
  border-radius: 9999px;
  z-index: 5; /* Reduced to match arrows */
}

.hero-dot-{{ section_id }} {
  height: 6px;
  width: 6px;
  border-radius: 9999px;
  background: rgba(255,255,255,0.3);
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  padding: 0;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.hero-dot-{{ section_id }}.active { width: 20px; }

.progress-bar-{{ section_id }} {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  background: #ffffff;
  transform: scaleX(0);
  transform-origin: left;
}

.active .progress-bar-{{ section_id }} {
  animation: fillProgress-{{ section_id }} {{ section.settings.auto_time }}s linear forwards;
}

@keyframes fillProgress-{{ section_id }} {
  0% { transform: scaleX(0); }
  100% { transform: scaleX(1); }
}
{%- endstyle -%}

<div class="hero-banner-{{ section_id }}" data-auto-time="{{ section.settings.auto_time }}">
  <div class="hero-slider-{{ section_id }}" id="Slider-{{ section_id }}">
    
    {%- liquid
      assign images_count = 0
      if section.settings.image_1 != blank
        assign images_count = images_count | plus: 1
      endif
      if section.settings.image_2 != blank
        assign images_count = images_count | plus: 1
      endif
      if section.settings.image_3 != blank
        assign images_count = images_count | plus: 1
      endif
    -%}

    {% if images_count > 0 %}
      <div class="hero-slide-{{ section_id }} clone">
         {% if section.settings.image_3 != blank %}
           {{ section.settings.image_3 | image_url: width: 2000 | image_tag: width: '100%', height: '100%' }}
         {% elsif section.settings.image_2 != blank %}
           {{ section.settings.image_2 | image_url: width: 2000 | image_tag: width: '100%', height: '100%' }}
         {% else %}
           {{ section.settings.image_1 | image_url: width: 2000 | image_tag: width: '100%', height: '100%' }}
         {% endif %}
      </div>

      {% if section.settings.image_1 != blank %}<div class="hero-slide-{{ section_id }}">{{ section.settings.image_1 | image_url: width: 2000 | image_tag: width: '100%', height: '100%' }}</div>{% endif %}
      {% if section.settings.image_2 != blank %}<div class="hero-slide-{{ section_id }}">{{ section.settings.image_2 | image_url: width: 2000 | image_tag: width: '100%', height: '100%' }}</div>{% endif %}
      {% if section.settings.image_3 != blank %}<div class="hero-slide-{{ section_id }}">{{ section.settings.image_3 | image_url: width: 2000 | image_tag: width: '100%', height: '100%' }}</div>{% endif %}

      <div class="hero-slide-{{ section_id }} clone">
        {% if section.settings.image_1 != blank %}
          {{ section.settings.image_1 | image_url: width: 2000 | image_tag: width: '100%', height: '100%' }}
        {% endif %}
      </div>
    {% else %}
      <div class="hero-slide-{{ section_id }}">
        <div class="hero-sk-wrapper-{{ section_id }}">
           <div class="sk-pulse-{{ section_id }}" style="width: 70%; height: 30px;"></div>
           <div class="sk-pulse-{{ section_id }}" style="width: 50%; height: 15px;"></div>
        </div>
      </div>
    {% endif %}
  </div>

  {% if images_count > 1 %}
    <button class="hero-nav-{{ section_id }} prev-{{ section_id }}" aria-label="Previous">
      <svg viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <button class="hero-nav-{{ section_id }} next-{{ section_id }}" aria-label="Next">
      <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="hero-dots-{{ section_id }}">
      {% for i in (1..images_count) %}
        <button class="hero-dot-{{ section_id }}{% if forloop.first %} active{% endif %}" data-index="{{ i }}">
          <div class="progress-bar-{{ section_id }}"></div>
        </button>
      {% endfor %}
    </div>
  {% endif %}
</div>

<script>
document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.hero-banner-{{ section_id }}');
  if (!container) return;
  const slider = container.querySelector('#Slider-{{ section_id }}');
  const dots = container.querySelectorAll('.hero-dot-{{ section_id }}');
  const totalRealSlides = {{ images_count }};
  if (totalRealSlides <= 1) return;

  let currentIndex = 1;
  let isAnimating = false;
  const autoTime = {{ section.settings.auto_time }} * 1000;
  let autoSlide;

  function updateSlider(animate = true) {
    slider.style.transition = animate ? "transform 500ms ease-in-out" : "none";
    slider.style.transform = "translateX(-" + (currentIndex * 100) + "%)";
    
    let activeDotIndex = currentIndex - 1;
    if (currentIndex === totalRealSlides + 1) activeDotIndex = 0;
    if (currentIndex === 0) activeDotIndex = totalRealSlides - 1;

    dots.forEach((dot, idx) => {
      dot.classList.remove('active');
      if (idx === activeDotIndex) {
        void dot.offsetWidth; 
        dot.classList.add('active');
      }
    });
  }

  function next() { if (!isAnimating) { isAnimating = true; currentIndex++; updateSlider(); } }
  function prev() { if (!isAnimating) { isAnimating = true; currentIndex--; updateSlider(); } }

  slider.addEventListener('transitionend', () => {
    if (currentIndex === totalRealSlides + 1) { currentIndex = 1; updateSlider(false); }
    else if (currentIndex === 0) { currentIndex = totalRealSlides; updateSlider(false); }
    isAnimating = false;
  });

  container.querySelector('.next-{{ section_id }}')?.addEventListener('click', () => { next(); resetAuto(); });
  container.querySelector('.prev-{{ section_id }}')?.addEventListener('click', () => { prev(); resetAuto(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => { currentIndex = parseInt(dot.dataset.index); updateSlider(); resetAuto(); });
  });

  function startAuto() { autoSlide = setInterval(next, autoTime); }
  function resetAuto() { clearInterval(autoSlide); startAuto(); }
  startAuto();
});
</script>

{% schema %}
{
  "name": "Hero Banner Slider",
  "settings": [
    { "type": "header", "content": "Images" },
    { "type": "image_picker", "id": "image_1", "label": "Image 1" },
    { "type": "image_picker", "id": "image_2", "label": "Image 2" },
    { "type": "image_picker", "id": "image_3", "label": "Image 3" },
    { "type": "header", "content": "Desktop Height" },
    { "type": "checkbox", "id": "full_height_desktop", "label": "Full Height (100%)", "default": false },
    { "type": "range", "id": "image_height_desktop", "label": "Height (px)", "min": 300, "max": 800, "step": 10, "default": 600 },
    { "type": "header", "content": "Tablet Height" },
    { "type": "checkbox", "id": "full_height_tablet", "label": "Full Height (100%)", "default": false },
    { "type": "range", "id": "image_height_tablet", "label": "Height (px)", "min": 300, "max": 800, "step": 10, "default": 500 },
    { "type": "header", "content": "Mobile Height" },
    { "type": "checkbox", "id": "full_height_mobile", "label": "Full Height (100%)", "default": false },
    { "type": "range", "id": "image_height_mobile", "label": "Height (px)", "min": 200, "max": 600, "step": 10, "default": 400 },
    { "type": "header", "content": "Arrow Navigation" },
    { "type": "range", "id": "arrow_size_mobile", "label": "Mobile Arrow Size", "min": 2, "max": 40, "step": 1, "default": 14 },
    { "type": "range", "id": "arrow_size_tablet", "label": "Tablet Arrow Size", "min": 2, "max": 40, "step": 1, "default": 16 },
    { "type": "range", "id": "arrow_size_desktop", "label": "Desktop Arrow Size", "min": 2, "max": 40, "step": 1, "default": 20 },
    { "type": "color", "id": "bg_color", "label": "Background Color", "default": "#f8f6f6" },
    { "type": "range", "id": "auto_time", "label": "Auto Slide (Sec)", "min": 2, "max": 10, "default": 4 }
  ],
  "presets": [{ "name": "Hero Banner Slider" }]
}
{% endschema %}
`



export const Announcement_Bar_Slider = `
{% assign section_id = section.id %}

{%- style -%}
.ai-announcement-bar-{{ section_id }} {
  width: 100%;
  background: {{ section.settings.bg_color }};
  color: {{ section.settings.text_color }};
  position: relative;
  overflow: hidden;
  {% if section.settings.show_border %}
    border-bottom: {{ section.settings.border_thickness }}px solid {{ section.settings.border_color }};
  {% else %}
    border-bottom: none;
  {% endif %}
  z-index: 10;
}

.ai-announcement-bar-inner-{{ section_id }} {
  padding-top: {{ section.settings.padding_vertical }}px;
  padding-bottom: {{ section.settings.padding_vertical }}px;
  padding-left: 50px;
  padding-right: 50px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 30px;
  margin: 0 auto;
}

.ai-announcement-viewport-{{ section_id }} {
  width: 100%;
  overflow: hidden;
  position: relative;
}

.ai-announcement-track-{{ section_id }} {
  display: flex;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.ai-announcement-slide-{{ section_id }} {
  min-width: 100%;
  text-align: center;
  font-weight: {{ section.settings.font_weight }};
  font-family: 'Noto Sans', sans-serif;
  font-size: {{ section.settings.font_size_mobile }}px;
  display: block;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 0 5px;
}

@media (min-width: 768px) {
  .ai-announcement-slide-{{ section_id }} {
    font-size: {{ section.settings.font_size_tablet }}px;
  }
}

@media (min-width: 1024px) {
  .ai-announcement-slide-{{ section_id }} {
    font-size: {{ section.settings.font_size_desktop }}px;
  }
}

.announcement-nav-{{ section_id }} {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 45px;
  background: {{ section.settings.bg_color }};
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 30;
}

.announcement-nav-{{ section_id }} svg {
  fill: none;
  stroke: {{ section.settings.arrow_color }};
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  
  width: {{ section.settings.arrow_size_mobile }}px;
  height: {{ section.settings.arrow_size_mobile }}px;
}

@media (min-width: 768px) {
  .announcement-nav-{{ section_id }} svg {
    width: {{ section.settings.arrow_size_tablet }}px;
    height: {{ section.settings.arrow_size_tablet }}px;
  }
}

@media (min-width: 1024px) {
  .announcement-nav-{{ section_id }} svg {
    width: {{ section.settings.arrow_size_desktop }}px;
    height: {{ section.settings.arrow_size_desktop }}px;
  }
}

.announcement-nav-{{ section_id }}:hover svg {
  transform: scale(1.2);
}

.nav-prev-{{ section_id }} { left: 0; }
.nav-next-{{ section_id }} { right: 0; }

.announcement-sk-{{ section_id }} {
  width: 160px;
  height: 12px;
  background-color: {{ section.settings.text_color | color_modify: 'alpha', 0.2 }};
  border-radius: 4px;
  display: inline-block;
  animation: barPulse 1.8s infinite ease-in-out;
}

@keyframes barPulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.8; }
}
{%- endstyle -%}

<div class="ai-announcement-bar-{{ section_id }}" data-interval="{{ section.settings.slide_interval }}">
  <div class="ai-announcement-bar-inner-{{ section_id }}">
    
    {%- liquid
      assign valid_slides = ""
      if section.settings.text_1 != blank and section.settings.text_1 != " "
        assign valid_slides = valid_slides | append: section.settings.text_1 | append: "||"
      endif
      if section.settings.text_2 != blank and section.settings.text_2 != " "
        assign valid_slides = valid_slides | append: section.settings.text_2 | append: "||"
      endif
      if section.settings.text_3 != blank and section.settings.text_3 != " "
        assign valid_slides = valid_slides | append: section.settings.text_3 | append: "||"
      endif
      if section.settings.text_4 != blank and section.settings.text_4 != " "
        assign valid_slides = valid_slides | append: section.settings.text_4 | append: "||"
      endif
      if section.settings.text_5 != blank and section.settings.text_5 != " "
        assign valid_slides = valid_slides | append: section.settings.text_5 | append: "||"
      endif
      
      assign slides_array = valid_slides | split: "||"
      assign slides_count = slides_array.size
    -%}

    {% if section.settings.enable_arrows and slides_count > 1 %}
      <button class="announcement-nav-{{ section_id }} nav-prev-{{ section_id }}" aria-label="Previous">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
    {% endif %}

    <div class="ai-announcement-viewport-{{ section_id }}">
      <div class="ai-announcement-track-{{ section_id }}">
        {% if slides_count > 0 %}
          {% for slide_text in slides_array %}
            <div class="ai-announcement-slide-{{ section_id }}">{{ slide_text }}</div>
          {% endfor %}
          <div class="ai-announcement-slide-{{ section_id }} clone">{{ slides_array[0] }}</div>
        {% else %}
          <div class="ai-announcement-slide-{{ section_id }}">
            <div class="announcement-sk-{{ section_id }}"></div>
          </div>
        {% endif %}
      </div>
    </div>

    {% if section.settings.enable_arrows and slides_count > 1 %}
      <button class="announcement-nav-{{ section_id }} nav-next-{{ section_id }}" aria-label="Next">
        <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button>
    {% endif %}

  </div>
</div>

<script>
(function() {
  const container = document.querySelector('.ai-announcement-bar-{{ section_id }}');
  if (!container) return;
  const track = container.querySelector('.ai-announcement-track-{{ section_id }}');
  const totalSlides = {{ slides_count }};
  if (totalSlides <= 1) return;

  let index = 0;
  let isMoving = false;
  const intervalTime = (parseInt(container.dataset.interval) || 4) * 1000;
  let autoPlay;

  function updateSlide(animate = true) {
    track.style.transition = animate ? 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)' : 'none';
    track.style.transform = 'translateX(-' + (index * 100) + '%)';
  }

  function nextSlide() {
    if (isMoving) return;
    isMoving = true;
    index++;
    updateSlide();
    track.addEventListener('transitionend', function handleEnd() {
      if (index >= totalSlides) { index = 0; updateSlide(false); }
      isMoving = false;
      track.removeEventListener('transitionend', handleEnd);
    });
  }

  function prevSlide() {
    if (isMoving) return;
    isMoving = true;
    if (index <= 0) {
      index = totalSlides;
      updateSlide(false);
      setTimeout(() => { index--; updateSlide(true); }, 10);
    } else {
      index--;
      updateSlide();
    }
    setTimeout(() => { isMoving = false; }, 600);
  }

  function startAuto() { autoPlay = setInterval(nextSlide, intervalTime); }
  function stopAuto() { clearInterval(autoPlay); }

  container.querySelector('.nav-next-{{ section_id }}')?.addEventListener('click', () => { stopAuto(); nextSlide(); startAuto(); });
  container.querySelector('.nav-prev-{{ section_id }}')?.addEventListener('click', () => { stopAuto(); prevSlide(); startAuto(); });

  startAuto();
})();
</script>

{% schema %}
{
  "name": "Announcement Bar Slider",
  "settings": [
    { "type": "header", "content": "Content (5 Slides)" },
    { "type": "text", "id": "text_1", "label": "Slide text 1", "default": "Free shipping on orders over ₹999" },
    { "type": "text", "id": "text_2", "label": "Slide text 2", "default": "New Arrivals: Authentic Mango Pickle" },
    { "type": "text", "id": "text_3", "label": "Slide text 3", "default": "Flat 10% Off on your first order!" },
    { "type": "text", "id": "text_4", "label": "Slide text 4" },
    { "type": "text", "id": "text_5", "label": "Slide text 5" },
    { "type": "header", "content": "Border & Layout" },
    { "type": "checkbox", "id": "show_border", "label": "Enable Bottom Border", "default": true },
    { "type": "range", "id": "border_thickness", "label": "Border Thickness", "min": 1, "max": 10, "default": 1, "unit": "px" },
    { "type": "color", "id": "border_color", "label": "Border Color", "default": "#333333" },
    { "type": "range", "id": "padding_vertical", "label": "Vertical Padding", "min": 0, "max": 40, "default": 8 },
    { "type": "header", "content": "Typography Settings" },
    { "type": "range", "id": "font_size_mobile", "label": "Mobile Font Size", "min": 10, "max": 20, "default": 12 },
    { "type": "range", "id": "font_size_tablet", "label": "Tablet Font Size", "min": 10, "max": 22, "default": 14 },
    { "type": "range", "id": "font_size_desktop", "label": "Desktop Font Size", "min": 10, "max": 24, "default": 15 },
    { "type": "select", "id": "font_weight", "label": "Font Weight", "default": "500", "options": [{"value":"400","label":"400"},{"value":"500","label":"500"},{"value":"600","label":"600"},{"value":"700","label":"700"}] },
    { "type": "header", "content": "Arrow Navigation" },
    { "type": "checkbox", "id": "enable_arrows", "label": "Show Arrow Navigation", "default": true },
    { "type": "range", "id": "arrow_size_mobile", "label": "Mobile Arrow Size", "min": 2, "max": 40, "step": 1, "default": 14 },
    { "type": "range", "id": "arrow_size_tablet", "label": "Tablet Arrow Size", "min": 2, "max": 40, "step": 1, "default": 16 },
    { "type": "range", "id": "arrow_size_desktop", "label": "Desktop Arrow Size", "min": 2, "max": 40, "step": 1, "default": 18 },
    { "type": "color", "id": "arrow_color", "label": "Arrow Color", "default": "#ffffff" },
    { "type": "header", "content": "Colors & Timing" },
    { "type": "color", "id": "bg_color", "label": "BG Color", "default": "#000000" },
    { "type": "color", "id": "text_color", "label": "Text Color", "default": "#ffffff" },
    { "type": "range", "id": "slide_interval", "label": "Slide Interval (Sec)", "min": 2, "max": 10, "default": 4 }
  ],
  "presets": [{ "name": "Announcement Bar Slider" }]
}
{% endschema %}
`



export const CategorySlider = `
{%- style -%}
  /* TRUE FULL WIDTH BREAKOUT */
  .section-container-{{ section.id }} {
    position: relative;
    width: 100% !important;
    left: 50% !important;
    right: 50% !important;
    margin-left: -50% !important;
    margin-right: -50% !important;
    overflow: hidden;
    box-sizing: border-box;
    background-color: {{ section.settings.bg_color }};
  }

  .section-inner-{{ section.id }} {
    width: 100%;
    box-sizing: border-box;
    padding: {{ section.settings.padding_mobile }}px;
  }

  /* MAIN TITLE STYLING */
  .main-title-{{ section.id }} {
    margin: 0 0 24px 0;
    line-height: 1.2;
    font-family: "Work Sans", sans-serif;
    color: {{ section.settings.main_title_color }};
    text-align: {{ section.settings.main_title_align }};
    font-weight: {{ section.settings.main_title_weight }};
    font-size: {{ section.settings.main_title_size_mobile }}px;
    outline: none !important;
  }

  .scroll-track-{{ section.id }} {
    display: flex;
    flex-wrap: nowrap; 
    overflow-x: auto; 
    gap: 16px;
    padding-bottom: 12px;
    scrollbar-width: none; 
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
    outline: none !important;
  }

  .scroll-track-{{ section.id }}:focus, 
  .scroll-track-{{ section.id }}:active {
    outline: none !important;
    box-shadow: none !important;
  }

  .scroll-track-{{ section.id }}:active {
    cursor: grabbing;
  }

  .scroll-track-{{ section.id }}::-webkit-scrollbar { display: none; }

  .item-{{ section.id }} {
    flex: 0 0 auto; 
    display: flex;
    flex-direction: column;
    align-items: center;
    text-decoration: none;
    width: {{ section.settings.image_size_mobile }}px;
    -webkit-user-drag: none;
    outline: none !important;
  }

  .img-wrapper-{{ section.id }} {
    background-color: #f3f4f6;
    border-radius: 50%;
    margin-bottom: 12px;
    overflow: hidden;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: {{ section.settings.image_size_mobile }}px;
    height: {{ section.settings.image_size_mobile }}px;
    pointer-events: none; 
  }

  .title-{{ section.id }} {
    text-align: center;
    font-family: "Noto Sans", sans-serif;
    font-weight: 700;
    color: {{ section.settings.text_color }};
    margin: 0;
    line-height: 1.2;
    font-size: {{ section.settings.font_size_mobile }}px;
  }

  /* TABLET VIEW */
  @media (min-width: 768px) {
    .section-inner-{{ section.id }} { padding: {{ section.settings.padding_tablet }}px; }
    .main-title-{{ section.id }} { font-size: {{ section.settings.main_title_size_tablet }}px; margin-bottom: 32px; }
    .scroll-track-{{ section.id }} { gap: 24px; }
    .item-{{ section.id }} { width: {{ section.settings.image_size_tablet }}px; }
    .img-wrapper-{{ section.id }} { 
      width: {{ section.settings.image_size_tablet }}px; 
      height: {{ section.settings.image_size_tablet }}px; 
    }
    .title-{{ section.id }} { font-size: {{ section.settings.font_size_tablet }}px; }
  }

  /* DESKTOP VIEW */
  @media (min-width: 1024px) {
    .section-inner-{{ section.id }} { padding: {{ section.settings.padding_desktop }}px; }
    .main-title-{{ section.id }} { font-size: {{ section.settings.main_title_size_desktop }}px; margin-bottom: 40px; }
    .scroll-track-{{ section.id }} { gap: 32px; }
    .item-{{ section.id }} { width: {{ section.settings.image_size_desktop }}px; }
    .img-wrapper-{{ section.id }} { 
      width: {{ section.settings.image_size_desktop }}px; 
      height: {{ section.settings.image_size_desktop }}px; 
    }
    .title-{{ section.id }} { font-size: {{ section.settings.font_size_desktop }}px; }
  }

  .img-{{ section.id }} { width: 100%; height: 100%; object-fit: cover; pointer-events: none; }

  /* SKELETON UI */
  .sk-main-title-{{ section.id }} {
    height: 30px; width: 40%; background: #e5e7eb; border-radius: 4px; margin-bottom: 24px;
    {% if section.settings.main_title_align == 'center' %} margin-left: auto; margin-right: auto; {% elsif section.settings.main_title_align == 'right' %} margin-left: auto; {% endif %}
  }
  .sk-box-{{ section.id }} {
    background: #e5e7eb; width: 100%; height: 100%;
    animation: sk-pulse 1.5s infinite ease-in-out;
  }
  .sk-text-{{ section.id }} {
    width: 80%; height: 12px; background: #e5e7eb; border-radius: 4px; margin-top: 8px;
  }
  @keyframes sk-pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
{%- endstyle -%}

<section class="section-container-{{ section.id }}">
  <div class="section-inner-{{ section.id }}">
    
    {% if section.settings.main_title != blank %}
      <h2 class="main-title-{{ section.id }}">{{ section.settings.main_title }}</h2>
    {% else %}
      <div class="sk-main-title-{{ section.id }} sk-box-{{ section.id }}"></div>
    {% endif %}

    <div id="Slider-{{ section.id }}" class="scroll-track-{{ section.id }}" tabindex="0">
      {% if section.settings.collection_list != blank %}
        {% for col in section.settings.collection_list %}
          <a href="{{ col.url }}" class="item-{{ section.id }} drag-link-{{ section.id }}">
            <div class="img-wrapper-{{ section.id }}">
              {% if col.featured_image != blank %}
                <img src="{{ col.featured_image | image_url: width: 400 }}" alt="{{ col.title }}" class="img-{{ section.id }}" width="100%" height="100%" loading="lazy">
              {% else %}
                <div class="sk-box-{{ section.id }}"></div>
              {% endif %}
            </div>
            <p class="title-{{ section.id }}">{{ col.title }}</p>
          </a>
        {% endfor %}
      {% else %}
        {% for i in (1..8) %}
          <div class="item-{{ section.id }}">
            <div class="img-wrapper-{{ section.id }}"><div class="sk-box-{{ section.id }}"></div></div>
            <div class="sk-text-{{ section.id }}"></div>
          </div>
        {% endfor %}
      {% endif %}
    </div>
  </div>
</section>

<script>
  (function() {
    const el = document.querySelector('#Slider-{{ section.id }}');
    if (!el) return;
    
    let isDown = false;
    let startX;
    let scrollLeft;
    let isDragging = false; // New flag to track actual movement

    el.addEventListener('mousedown', (e) => {
      isDown = true;
      isDragging = false; 
      el.style.scrollBehavior = 'auto';
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
    });

    window.addEventListener('mouseup', () => {
      isDown = false;
      el.style.scrollBehavior = 'smooth';
      // Short timeout to let the click event fire before resetting the drag flag
      setTimeout(() => { isDragging = false; }, 50);
    });

    el.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX) * 2; 
      
      // If the mouse moves more than 5 pixels, it's a drag, not a click
      if (Math.abs(x - startX) > 5) {
        isDragging = true;
      }
      
      if (isDragging) {
        e.preventDefault();
        el.scrollLeft = scrollLeft - walk;
      }
    });

    // PREVENT LINK OPENING IF DRAGGING
    const links = el.querySelectorAll('.drag-link-{{ section.id }}');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        if (isDragging) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      });
    });
  })();
</script>

{% schema %}
{
  "name": "Category Slider Section",
  "settings": [
    { "type": "collection_list", "id": "collection_list", "label": "Collections" },
    { "type": "color", "id": "bg_color", "label": "Background Color", "default": "#ffffff" },
    { "type": "color", "id": "text_color", "label": "Collection Title Color", "default": "#111827" },
    { "type": "header", "content": "Main Title Settings" },
    { "type": "text", "id": "main_title", "label": "Main Title", "default": "Shop by Category" },
    { "type": "color", "id": "main_title_color", "label": "Main Title Color", "default": "#111827" },
    { "type": "select", "id": "main_title_align", "label": "Main Title Alignment", "options": [
        { "value": "left", "label": "Left" },
        { "value": "center", "label": "Center" },
        { "value": "right", "label": "Right" }
      ], "default": "center" },
    { "type": "select", "id": "main_title_weight", "label": "Main Title Weight", "options": [
        { "value": "400", "label": "Regular" },
        { "value": "600", "label": "Semi Bold" },
        { "value": "700", "label": "Bold" },
        { "value": "900", "label": "Black" }
      ], "default": "700" },
    { "type": "range", "id": "main_title_size_desktop", "min": 10, "max": 100, "step": 1, "default": 32, "unit": "px", "label": "Main Title Size (Desktop)" },
    { "type": "range", "id": "main_title_size_tablet", "min": 10, "max": 80, "step": 1, "default": 28, "unit": "px", "label": "Main Title Size (Tablet)" },
    { "type": "range", "id": "main_title_size_mobile", "min": 10, "max": 60, "step": 1, "default": 24, "unit": "px", "label": "Main Title Size (Mobile)" },
    { "type": "header", "content": "Section Padding (All Sides)" },
    { "type": "range", "id": "padding_desktop", "min": 0, "max": 100, "step": 1, "default": 40, "unit": "px", "label": "Desktop Padding" },
    { "type": "range", "id": "padding_tablet", "min": 0, "max": 100, "step": 1, "default": 30, "unit": "px", "label": "Tablet Padding" },
    { "type": "range", "id": "padding_mobile", "min": 0, "max": 100, "step": 1, "default": 20, "unit": "px", "label": "Mobile Padding" },
    { "type": "header", "content": "Image Size Controls" },
    { "type": "range", "id": "image_size_desktop", "min": 50, "max": 250, "step": 2, "default": 110, "unit": "px", "label": "Desktop Image" },
    { "type": "range", "id": "image_size_tablet", "min": 40, "max": 200, "step": 2, "default": 90, "unit": "px", "label": "Tablet Image" },
    { "type": "range", "id": "image_size_mobile", "min": 30, "max": 150, "step": 2, "default": 80, "unit": "px", "label": "Mobile Image" },
    { "type": "header", "content": "Collection Title Font Size" },
    { "type": "range", "id": "font_size_desktop", "min": 10, "max": 30, "step": 1, "default": 14, "unit": "px", "label": "Desktop Font" },
    { "type": "range", "id": "font_size_tablet", "min": 10, "max": 26, "step": 1, "default": 13, "unit": "px", "label": "Tablet Font" },
    { "type": "range", "id": "font_size_mobile", "min": 8, "max": 20, "step": 1, "default": 12, "unit": "px", "label": "Mobile Font" }
  ],
  "presets": [{ "name": "Category Slider Section" }]
}
{% endschema %}
`


export const CustomCatGrid = `
{%- style -%}
  /* PARENT FULL WIDTH BREAKOUT */
  .section-container-{{ section.id }} {
    position: relative;
    width: 100% !important;
    left: 50% !important;
    right: 50% !important;
    margin-left: -50% !important;
    margin-right: -50% !important;
    background-color: {{ section.settings.bg_color }};
    overflow: hidden;
    box-sizing: border-box;
    
    /* MOBILE SPACING (FOLLOWING CUSTOM MEDIA QUERIES) */
    padding-top: {{ section.settings.pv_mobile }}px;
    padding-bottom: {{ section.settings.pv_mobile }}px;
  }

  .section-inner-{{ section.id }} {
    width: 100%;
    box-sizing: border-box;
    /* MOBILE SIDE SPACING */
    padding-left: {{ section.settings.ph_mobile }}px;
    padding-right: {{ section.settings.ph_mobile }}px;
  }

  /* GRID TRACK - FORCED 4 COLUMNS ON ALL SCREENS */
  .gallery-grid-{{ section.id }} {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    width: 100%;
    user-select: none;
    -webkit-user-select: none;
    outline: none !important;
  }

  /* CARD STYLE */
  .gallery-card-{{ section.id }} {
    text-decoration: none;
    outline: none !important;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }

  .img-box-{{ section.id }} {
    width: 100%;
    aspect-ratio: 1 / 1;
    overflow: hidden;
    background-color: #f3f4f6;
    margin-bottom: 8px;
    border-radius: {{ section.settings.border_radius }}px;
    position: relative;
  }

  .img-box-{{ section.id }} img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover;
    pointer-events: none;
    transition: transform 0.5s ease;
  }

  .gallery-card-{{ section.id }}:hover img {
    transform: scale(1.05);
  }

  .title-{{ section.id }} {
    margin: 0;
    font-family: "Noto Sans", sans-serif;
    color: {{ section.settings.text_color }};
    text-align: center;
    font-size: {{ section.settings.font_size_mobile }}px;
    font-weight: {{ section.settings.font_weight }};
    line-height: 1.2;
    word-break: break-word;
  }

  /* TABLET VIEW SPACING & FONTS */
  @media (min-width: 768px) {
    .section-container-{{ section.id }} { 
      padding-top: {{ section.settings.pv_tablet }}px;
      padding-bottom: {{ section.settings.pv_tablet }}px;
    }
    .section-inner-{{ section.id }} {
      padding-left: {{ section.settings.ph_tablet }}px;
      padding-right: {{ section.settings.ph_tablet }}px;
    }
    .gallery-grid-{{ section.id }} { gap: 15px; }
    .title-{{ section.id }} { font-size: {{ section.settings.font_size_tablet }}px; }
  }

  /* DESKTOP VIEW SPACING & FONTS */
  @media (min-width: 1024px) {
    .section-container-{{ section.id }} { 
      padding-top: {{ section.settings.pv_desktop }}px;
      padding-bottom: {{ section.settings.pv_desktop }}px;
    }
    .section-inner-{{ section.id }} {
      padding-left: {{ section.settings.ph_desktop }}px;
      padding-right: {{ section.settings.ph_desktop }}px;
    }
    .gallery-grid-{{ section.id }} { gap: 24px; }
    .title-{{ section.id }} { font-size: {{ section.settings.font_size_desktop }}px; }
  }

  /* VISUAL SKELETON UI */
  .sk-box-{{ section.id }} {
    width: 100%; height: 100%; background: #e5e7eb;
    animation: sk-pulse 1.5s infinite ease-in-out;
  }
  .sk-text-{{ section.id }} {
    width: 70%; height: 8px; background: #e5e7eb; margin: 8px auto 0; border-radius: 2px;
  }
  @keyframes sk-pulse { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
{%- endstyle -%}

<section class="section-container-{{ section.id }}">
  <div class="section-inner-{{ section.id }}">
    <div class="gallery-grid-{{ section.id }}">
      
      {%- assign collection_count = 0 -%}
      
      {%- for i in (1..4) -%}
        {%- capture col_id -%}collection_{{ i }}{%- endcapture -%}
        {%- assign collection = section.settings[col_id] -%}
        
        {%- if collection != blank -%}
          {%- assign collection_count = collection_count | plus: 1 -%}
          <a href="{{ collection.url }}" class="gallery-card-{{ section.id }}">
            <div class="img-box-{{ section.id }}">
              {% if collection.featured_image != blank %}
                <img src="{{ collection.featured_image | image_url: width: 800 }}" 
                     alt="{{ collection.title | escape }}" 
                     width="100%" height="100%" 
                     loading="lazy">
              {% else %}
                <div class="sk-box-{{ section.id }}"></div>
              {% endif %}
            </div>
            <p class="title-{{ section.id }}">{{ collection.title }}</p>
          </a>
        {%- endif -%}
      {%- endfor -%}

      {%- if collection_count == 0 -%}
        {%- for i in (1..4) -%}
          <div class="gallery-card-{{ section.id }}">
            <div class="img-box-{{ section.id }}"><div class="sk-box-{{ section.id }}"></div></div>
            <div class="sk-text-{{ section.id }}"></div>
          </div>
        {%- endfor -%}
      {%- endif -%}

    </div>
  </div>
</section>

{% schema %}
{
  "name": "custom-cat-grid",
  "settings": [
    { "type": "header", "content": "Select Exactly 4 Collections" },
    { "type": "collection", "id": "collection_1", "label": "Collection 1" },
    { "type": "collection", "id": "collection_2", "label": "Collection 2" },
    { "type": "collection", "id": "collection_3", "label": "Collection 3" },
    { "type": "collection", "id": "collection_4", "label": "Collection 4" },
    { "type": "color", "id": "bg_color", "label": "Background Color", "default": "#f8f6f6" },
    { "type": "color", "id": "text_color", "label": "Category Title Color", "default": "#221310" },
    { "type": "range", "id": "border_radius", "min": 0, "max": 100, "step": 2, "default": 0, "unit": "px", "label": "Image Roundness" },
    { "type": "header", "content": "Desktop Spacing" },
    { "type": "range", "id": "pv_desktop", "min": 0, "max": 200, "step": 2, "default": 60, "unit": "px", "label": "Top & Bottom Space" },
    { "type": "range", "id": "ph_desktop", "min": 0, "max": 200, "step": 2, "default": 40, "unit": "px", "label": "Left & Right Space" },
    { "type": "header", "content": "Tablet Spacing" },
    { "type": "range", "id": "pv_tablet", "min": 0, "max": 150, "step": 2, "default": 40, "unit": "px", "label": "Top & Bottom Space" },
    { "type": "range", "id": "ph_tablet", "min": 0, "max": 150, "step": 2, "default": 20, "unit": "px", "label": "Left & Right Space" },
    { "type": "header", "content": "Mobile Spacing" },
    { "type": "range", "id": "pv_mobile", "min": 0, "max": 100, "step": 2, "default": 20, "unit": "px", "label": "Top & Bottom Space" },
    { "type": "range", "id": "ph_mobile", "min": 0, "max": 100, "step": 2, "default": 16, "unit": "px", "label": "Left & Right Space" },
    { "type": "header", "content": "Category Title Styling" },
    { "type": "select", "id": "font_weight", "label": "Font Weight", "options": [
        { "value": "400", "label": "Regular" },
        { "value": "500", "label": "Medium" },
        { "value": "600", "label": "Semi-Bold" },
        { "value": "700", "label": "Bold" }
      ], "default": "500" },
    { "type": "range", "id": "font_size_desktop", "min": 10, "max": 50, "step": 1, "default": 18, "label": "Desktop Font Size" },
    { "type": "range", "id": "font_size_tablet", "min": 10, "max": 40, "step": 1, "default": 16, "label": "Tablet Font Size" },
    { "type": "range", "id": "font_size_mobile", "min": 8, "max": 30, "step": 1, "default": 14, "label": "Mobile Font Size" }
  ],
  "presets": [{ "name": "custom-cat-grid" }]
}
{% endschema %}
`


export const CustomUSPOfferSection = `
{%- style -%}
  .usp-section-{{ section.id }} {
    width: 100% !important; /* Full width as per instructions */
    background-color: {{ section.settings.bg_color }};
    padding-top: {{ section.settings.padding_vertical_mobile }}px;
    padding-bottom: {{ section.settings.padding_vertical_mobile }}px;
    overflow: hidden;
  }

  .usp-inner-{{ section.id }} {
    width: 98%;
    max-width: 1280px;
    margin: 0 auto;
    padding-left: 4px;
    padding-right: 4px;
  }

  .usp-grid-{{ section.id }} {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-color: #d1d5db; /* gray-300 */
  }

  .usp-item-{{ section.id }} {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 0 4px;
    border-left: 1px solid #d1d5db;
  }

  .usp-item-{{ section.id }}:first-child {
    border-left: none;
  }

  .usp-icon-wrapper-{{ section.id }} {
    width: 40px;
    height: 40px;
  }

  .usp-content-{{ section.id }} {
    text-align: center;
  }

  .usp-title-{{ section.id }} {
    margin: 0;
    font-family: {{ section.settings.font_display | default: 'Work Sans, sans-serif' }};
    font-weight: {{ section.settings.title_weight }};
    color: {{ section.settings.title_color }};
    font-size: {{ section.settings.title_size_mobile }}px;
    line-height: 1.2;
  }

  .usp-text-{{ section.id }} {
    margin: 4px 0 0 0;
    font-family: {{ section.settings.font_body | default: 'Noto Sans, sans-serif' }};
    color: {{ section.settings.text_color }};
    font-size: {{ section.settings.text_size_mobile }}px;
  }

  /* Skeleton Styles - Using visual boxes instead of text */
  .skeleton-icon-{{ section.id }} {
    width: 100%;
    height: 100%;
    background: #e0e0e0;
    border-radius: {{ section.settings.border_radius | default: '0.25rem' }};
  }

  /* Media Queries based on provided breakpoints */
  @media (min-width: 768px) {
    .usp-section-{{ section.id }} {
      padding-top: {{ section.settings.padding_vertical_desktop }}px;
      padding-bottom: {{ section.settings.padding_vertical_desktop }}px;
    }
    .usp-inner-{{ section.id }} {
      padding-left: 16px;
      padding-right: 16px;
    }
    .usp-item-{{ section.id }} {
      flex-direction: row;
      text-align: left;
      gap: 16px;
      padding: 0 24px;
    }
    .usp-content-{{ section.id }} {
      text-align: left;
    }
    .usp-title-{{ section.id }} {
      font-size: {{ section.settings.title_size_tablet }}px;
    }
    .usp-text-{{ section.id }} {
      font-size: {{ section.settings.text_size_tablet }}px;
    }
  }

  @media (min-width: 1024px) {
    .usp-icon-wrapper-{{ section.id }} {
      width: 64px;
      height: 64px;
    }
    .usp-title-{{ section.id }} {
      font-size: {{ section.settings.title_size_desktop }}px;
    }
    .usp-text-{{ section.id }} {
      font-size: {{ section.settings.text_size_desktop }}px;
    }
  }
{%- endstyle -%}

<section class="usp-section-{{ section.id }}">
  <div class="usp-inner-{{ section.id }}">
    <div class="usp-grid-{{ section.id }}">
      {%- for block in section.blocks -%}
        <div class="usp-item-{{ section.id }}" {{ block.shopify_attributes }}>
          <div class="usp-icon-wrapper-{{ section.id }}">
            {%- if block.settings.icon_image != blank -%}
              <img
                src="{{ block.settings.icon_image | image_url: width: 128 }}"
                alt="{{ block.settings.title | escape }}"
                loading="lazy"
                width="100%"
                height="100%"
                style="object-fit: contain;"
              >
            {%- else -%}
              <div class="skeleton-icon-{{ section.id }}"></div>
            {%- endif -%}
          </div>
          <div class="usp-content-{{ section.id }}">
            <h1 class="usp-title-{{ section.id }}">{{ block.settings.title }}</h1>
            <p class="usp-text-{{ section.id }}">{{ block.settings.subtext }}</p>
          </div>
        </div>
      {%- endfor -%}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Custom USP Section",
  "max_blocks": 3,
  "settings": [
    {
      "type": "color",
      "id": "bg_color",
      "label": "Background Color",
      "default": "#f3f3f3"
    },
    {
      "type": "color",
      "id": "title_color",
      "label": "Title Color",
      "default": "#374151"
    },
    {
      "type": "color",
      "id": "text_color",
      "label": "Subtext Color",
      "default": "#6b7280"
    },
    {
      "type": "header",
      "content": "Desktop Typography"
    },
    {
      "type": "range",
      "id": "title_size_desktop",
      "min": 12,
      "max": 40,
      "step": 1,
      "unit": "px",
      "label": "Title Font Size",
      "default": 24
    },
    {
      "type": "range",
      "id": "text_size_desktop",
      "min": 10,
      "max": 24,
      "step": 1,
      "unit": "px",
      "label": "Subtext Font Size",
      "default": 16
    },
    {
      "type": "header",
      "content": "Tablet Typography"
    },
    {
      "type": "range",
      "id": "title_size_tablet",
      "min": 10,
      "max": 30,
      "step": 1,
      "unit": "px",
      "label": "Title Font Size",
      "default": 18
    },
    {
      "type": "range",
      "id": "text_size_tablet",
      "min": 10,
      "max": 20,
      "step": 1,
      "unit": "px",
      "label": "Subtext Font Size",
      "default": 14
    },
    {
      "type": "header",
      "content": "Mobile Typography"
    },
    {
      "type": "range",
      "id": "title_size_mobile",
      "min": 8,
      "max": 20,
      "step": 1,
      "unit": "px",
      "label": "Title Font Size",
      "default": 12
    },
    {
      "type": "range",
      "id": "text_size_mobile",
      "min": 8,
      "max": 18,
      "step": 1,
      "unit": "px",
      "label": "Subtext Font Size",
      "default": 10
    },
    {
      "type": "select",
      "id": "title_weight",
      "label": "Title Weight",
      "options": [
        { "value": "400", "label": "Regular" },
        { "value": "500", "label": "Medium" },
        { "value": "600", "label": "Semi-Bold" },
        { "value": "700", "label": "Bold" }
      ],
      "default": "600"
    },
    {
      "type": "header",
      "content": "Section Padding"
    },
    {
      "type": "range",
      "id": "padding_vertical_desktop",
      "min": 0,
      "max": 100,
      "step": 5,
      "unit": "px",
      "label": "Vertical Padding (Desktop)",
      "default": 40
    },
    {
      "type": "range",
      "id": "padding_vertical_mobile",
      "label": "Mobile Vertical Padding",
      "min": 0,
      "max": 100,
      "step": 2,
      "unit": "px",
      "default": 16
    }
  ],
  "blocks": [
    {
      "type": "usp_item",
      "name": "USP Item",
      "settings": [
        {
          "type": "image_picker",
          "id": "icon_image",
          "label": "Icon Image"
        },
        {
          "type": "text",
          "id": "title",
          "label": "Title",
          "default": "Benefit Title"
        },
        {
          "type": "text",
          "id": "subtext",
          "label": "Subtext",
          "default": "Add a short description here"
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "Custom USP Section",
      "blocks": [
        { "type": "usp_item", "settings": { "title": "Free Shipping", "subtext": "above ₹500" } },
        { "type": "usp_item", "settings": { "title": "Cash on Delivery", "subtext": "on all orders" } },
        { "type": "usp_item", "settings": { "title": "Easy Returns", "subtext": "for 7 days" } }
      ]
    }
  ]
}
{% endschema %}
`