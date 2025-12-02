import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface AnimationOptions {
  scrollTrigger?: gsap.plugins.ScrollTriggerInstanceVars
  [key: string]: any
}

export const useAnimations = () => {
  // Register GSAP plugins
  if (import.meta.client) {
    gsap.registerPlugin(ScrollTrigger)
  }

  /**
   * Fade in animation
   */
  const fadeIn = (element: string | Element, options = {}) => {
    return gsap.from(element, {
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Fade in and slide up animation
   */
  const fadeInUp = (element: string | Element, options = {}) => {
    return gsap.from(element, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Fade in and slide down animation
   */
  const fadeInDown = (element: string | Element, options = {}) => {
    return gsap.from(element, {
      y: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Fade in and slide from left
   */
  const fadeInLeft = (element: string | Element, options = {}) => {
    return gsap.from(element, {
      x: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Fade in and slide from right
   */
  const fadeInRight = (element: string | Element, options = {}) => {
    return gsap.from(element, {
      x: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Scale animation
   */
  const scaleIn = (element: string | Element, options = {}) => {
    return gsap.from(element, {
      scale: 0.8,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.7)',
      ...options
    })
  }

  /**
   * Scroll reveal animation
   */
  const scrollReveal = (element: string | Element, options: AnimationOptions = {}) => {
    return gsap.from(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
        ...options.scrollTrigger
      },
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Stagger animation for multiple elements
   */
  const staggerReveal = (elements: string | Element[], options: AnimationOptions = {}) => {
    return gsap.from(elements, {
      scrollTrigger: {
        trigger: elements,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
        ...options.scrollTrigger
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Parallax effect
   */
  const parallax = (element: string | Element, speed = 0.5) => {
    return gsap.to(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      },
      y: (i, target) => {
        if (import.meta.client) {
          return -ScrollTrigger.maxScroll(window) * speed
        }
        return 0
      },
      ease: 'none'
    })
  }

  /**
   * Text reveal animation
   */
  const textReveal = (element: string | Element, options = {}) => {
    return gsap.from(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      },
      opacity: 0,
      y: 20,
      duration: 1,
      stagger: 0.05,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Hero timeline animation
   */
  const heroTimeline = () => {
    const tl = gsap.timeline()
    
    tl.from('.hero-title', {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power4.out'
    })
    .from('.hero-subtitle', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.5')
    .from('.hero-cta', {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.7)',
      stagger: 0.2
    }, '-=0.3')

    return tl
  }

  /**
   * Card hover effect
   */
  const cardHover = (element: string | Element) => {
    const el = typeof element === 'string' ? document.querySelector(element) : element
    if (!el) return

    el.addEventListener('mouseenter', () => {
      gsap.to(el, {
        y: -10,
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.out'
      })
    })

    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        y: 0,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      })
    })
  }

  /**
   * Smooth scroll to element
   */
  const scrollTo = (target: string | HTMLElement, options = {}) => {
    return gsap.to(globalThis, {
      duration: 1,
      scrollTo: {
        y: target,
        offsetY: 80
      },
      ease: 'power3.inOut',
      ...options
    })
  }

  /**
   * Kill all ScrollTriggers
   */
  const killScrollTriggers = () => {
    for (const st of ScrollTrigger.getAll()) {
      st.kill()
    }
  }

  return {
    fadeIn,
    fadeInUp,
    fadeInDown,
    fadeInLeft,
    fadeInRight,
    scaleIn,
    scrollReveal,
    staggerReveal,
    parallax,
    textReveal,
    heroTimeline,
    cardHover,
    scrollTo,
    killScrollTriggers
  }
}
