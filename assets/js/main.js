const initSite = () => {
  const hamburgerBtn = document.getElementById('hamburger-button')
  const mobileMenu = document.getElementById('mobile-menu')

  const toggleMenu = () => {
      mobileMenu.classList.toggle('hidden')
      mobileMenu.classList.toggle('flex')
      hamburgerBtn.classList.toggle('toggle-btn')
  }

  // #mobile-menu no longer exists (the fullscreen menu in theme.js replaced it),
  // so skip this instead of throwing "Cannot read properties of null".
  if (!hamburgerBtn || !mobileMenu) return

  hamburgerBtn.addEventListener('click', toggleMenu)
  mobileMenu.addEventListener('click', toggleMenu)
}

document.addEventListener('DOMContentLoaded', initSite)