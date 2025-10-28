/**
 * Smooth scroll to an element with customizable duration
 * @param {string} elementId - The ID of the element to scroll to
 * @param {number} duration - Duration of scroll in milliseconds (default: 1500ms = 1.5 seconds)
 * 
 * 🎨 ADJUST SCROLL SPEED HERE: Change the default value (1500) to make scrolling faster or slower
 * - Faster: 800-1200ms
 * - Medium: 1500-2000ms (current)
 * - Slower: 2500-3500ms
 */
export const smoothScrollTo = (elementId, duration = 1500) => {
  const element = document.getElementById(elementId)
  if (!element) return

  // Offset for sticky header + some padding (adjust this value if needed)
  const headerOffset = 120
  const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - headerOffset
  const startPosition = window.pageYOffset
  const distance = targetPosition - startPosition
  let startTime = null

  const animation = (currentTime) => {
    if (startTime === null) startTime = currentTime
    const timeElapsed = currentTime - startTime
    const progress = Math.min(timeElapsed / duration, 1)
    
    // Easing function (ease-in-out-cubic) for smooth animation
    const ease = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2

    window.scrollTo(0, startPosition + distance * ease)

    if (timeElapsed < duration) {
      requestAnimationFrame(animation)
    }
  }

  requestAnimationFrame(animation)
}

