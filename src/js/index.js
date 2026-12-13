import '../scss/style.scss'
import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'

const MOBILE_BREAKPOINT = 512
const LAPTOP_BREAKPOINT = 1024

const catalogSections = [
  {
    sectionSelector: '.catalog--type--brands',
    visibleLimit:
      window.innerWidth < LAPTOP_BREAKPOINT && window.innerWidth > MOBILE_BREAKPOINT ? 6 : 8
  },
  {
    sectionSelector: '.catalog--type--devices',
    visibleLimit:
      window.innerWidth < LAPTOP_BREAKPOINT && window.innerWidth > MOBILE_BREAKPOINT ? 3 : 4
  }
]

function setupDrawerMenu() {
  const burgerBtn = document.querySelector('.header__burger-btn')
  const closeBtn = document.querySelector('.sidebar__close-btn')
  const sidebar = document.querySelector('.sidebar')
  const overlay = document.querySelector('.sidebar__overlay')

  if (!burgerBtn || !sidebar || !overlay) {
    return
  }

  const openMenu = () => {
    sidebar.classList.add('sidebar--state--open')
    overlay.classList.add('sidebar__overlay--state--visible')
    burgerBtn.setAttribute('aria-expanded', 'true')
  }

  const closeMenu = () => {
    sidebar.classList.remove('sidebar--state--open')
    overlay.classList.remove('sidebar__overlay--state--visible')
    burgerBtn.setAttribute('aria-expanded', 'false')
  }

  burgerBtn.addEventListener('click', openMenu)
  overlay.addEventListener('click', closeMenu)

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMenu)
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && sidebar.classList.contains('sidebar--state--open')) {
      closeMenu()
    }
  })
}

function setupMobileSliders() {
  const sliderElements = document.querySelectorAll('.catalog__slider.swiper')

  sliderElements.forEach((sliderEl) => {
    const paginationEl = sliderEl.querySelector('.swiper-pagination')

    new Swiper(sliderEl, {
      modules: [Pagination],
      slidesPerView: 'auto',
      spaceBetween: 16,
      loop: false,
      pagination: {
        el: paginationEl,
        clickable: true
      }
    })
  })

  const pricesSliderEl = document.querySelector('.prices__table.swiper')
  const pricesPaginationEl = document.querySelector('.prices__pagination')

  if (pricesSliderEl && pricesPaginationEl) {
    new Swiper(pricesSliderEl, {
      modules: [Pagination],
      slidesPerView: 'auto',
      spaceBetween: 16,
      loop: false,
      pagination: {
        el: pricesPaginationEl,
        clickable: true
      }
    })
  }
}

function setupExpandableGrids() {
  catalogSections.forEach(({ sectionSelector, visibleLimit }) => {
    const sectionEl = document.querySelector(sectionSelector)
    if (!sectionEl) {
      return
    }

    const items = sectionEl.querySelectorAll('.catalog__item')
    const toggleBtn = sectionEl.querySelector('.catalog__toggle-btn')
    const toggleLabel = sectionEl.querySelector('.catalog__toggle-label')
    const toggleIcon = sectionEl.querySelector('.catalog__toggle-icon')

    if (!toggleBtn || !toggleLabel || !toggleIcon) {
      return
    }

    items.forEach((item, index) => {
      if (index >= visibleLimit) {
        item.classList.add('catalog__item--state--hidden')
      }
    })

    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true'
      const nextExpanded = !isExpanded

      items.forEach((item, index) => {
        if (index >= visibleLimit) {
          item.classList.toggle('catalog__item--state--hidden', !nextExpanded)
        }
      })

      toggleBtn.setAttribute('aria-expanded', String(nextExpanded))
      toggleLabel.textContent = nextExpanded ? 'Hide' : 'Show All'
      toggleIcon.classList.toggle('catalog__toggle-icon--state--expanded', nextExpanded)
    })
  })
}

setupDrawerMenu()

if (window.innerWidth <= MOBILE_BREAKPOINT) {
  setupMobileSliders()
} else {
  setupExpandableGrids()
}
