document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initPromoCopy();
  initFaqAccordion();
  initChatForm();
  initModal();
});

function initMobileMenu() {
  const header = document.querySelector('.header');
  const burger = document.querySelector('.header__burger');
  const nav = document.querySelector('.header__nav');
  const actions = document.querySelector('.header__actions');
  const navLinks = document.querySelectorAll('.nav__link');

  if (!header || !burger || !nav) {
    return;
  }

  if (!document.querySelector('.header__mobile-panel')) {
    const mobilePanel = document.createElement('div');
    mobilePanel.className = 'header__mobile-panel';

    if (nav) {
      mobilePanel.appendChild(nav.cloneNode(true));
    }

    if (actions) {
      mobilePanel.appendChild(actions.cloneNode(true));
    }

    header.appendChild(mobilePanel);
  }

  const mobilePanel = document.querySelector('.header__mobile-panel');
  const mobileLinks = mobilePanel ? mobilePanel.querySelectorAll('.nav__link') : [];

  const openMenu = () => {
    burger.classList.add('is-active');
    burger.setAttribute('aria-expanded', 'true');
    mobilePanel.classList.add('is-open');
    document.body.classList.add('menu-open');
  };

  const closeMenu = () => {
    burger.classList.remove('is-active');
    burger.setAttribute('aria-expanded', 'false');
    mobilePanel.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };

  burger.addEventListener('click', () => {
    const isOpen = burger.classList.contains('is-active');

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target;

    if (
      mobilePanel.classList.contains('is-open') &&
      !mobilePanel.contains(target) &&
      !burger.contains(target)
    ) {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobilePanel.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

function initPromoCopy() {
  const copyButtons = document.querySelectorAll('[data-copy-target]');

  if (!copyButtons.length) {
    return;
  }

  copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const targetSelector = button.getAttribute('data-copy-target');
      const target = document.querySelector(targetSelector);

      if (!target) {
        return;
      }

      const text = target.textContent.trim();
      const originalText = button.textContent;

      try {
        await navigator.clipboard.writeText(text);
        button.textContent = 'Скопировано';
        button.classList.add('is-copied');
      } catch (error) {
        fallbackCopyText(text);
        button.textContent = 'Скопировано';
        button.classList.add('is-copied');
      }

      setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('is-copied');
      }, 1800);
    });
  });
}

function fallbackCopyText(text) {
  const tempInput = document.createElement('textarea');
  tempInput.value = text;
  tempInput.setAttribute('readonly', '');
  tempInput.style.position = 'absolute';
  tempInput.style.left = '-9999px';

  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);
}

function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  if (!faqItems.length) {
    return;
  }

  faqItems.forEach((item) => {
    const button = item.querySelector('.faq-item__button');
    const content = item.querySelector('.faq-item__content');

    if (!button || !content) {
      return;
    }

    if (item.classList.contains('is-open')) {
      content.style.maxHeight = `${content.scrollHeight}px`;
      button.setAttribute('aria-expanded', 'true');
    } else {
      content.style.maxHeight = '0px';
      content.style.overflow = 'hidden';
      button.setAttribute('aria-expanded', 'false');
    }

    button.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      faqItems.forEach((faqItem) => {
        const faqButton = faqItem.querySelector('.faq-item__button');
        const faqContent = faqItem.querySelector('.faq-item__content');

        if (!faqButton || !faqContent) {
          return;
        }

        faqItem.classList.remove('is-open');
        faqButton.setAttribute('aria-expanded', 'false');
        faqContent.style.maxHeight = '0px';
        faqContent.style.overflow = 'hidden';
      });

      if (!isOpen) {
        item.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = `${content.scrollHeight}px`;
        content.style.overflow = 'hidden';
      }
    });
  });

  window.addEventListener('resize', () => {
    faqItems.forEach((item) => {
      const content = item.querySelector('.faq-item__content');

      if (!content) {
        return;
      }

      if (item.classList.contains('is-open')) {
        content.style.maxHeight = `${content.scrollHeight}px`;
      }
    });
  });
}

function initChatForm() {
  const form = document.querySelector('.chat-widget__form');

  if (!form) {
    return;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const existingMessage = form.querySelector('.form-message');

    if (existingMessage) {
      existingMessage.remove();
    }

    const message = document.createElement('div');
    message.className = 'form-message';
    message.textContent = 'Форма отправлена. Это демонстрационный режим.';
    message.style.marginTop = '10px';
    message.style.fontSize = '14px';
    message.style.color = '#40db75';

    if (submitButton) {
      submitButton.insertAdjacentElement('afterend', message);
    } else {
      form.appendChild(message);
    }

    form.reset();

    setTimeout(() => {
      message.remove();
    }, 2500);
  });
}

function initModal() {
  const openButtons = document.querySelectorAll('[data-modal-open]');
  const closeButtons = document.querySelectorAll('[data-modal-close]');
  const modals = document.querySelectorAll('.modal');

  if (!openButtons.length || !modals.length) {
    return;
  }

  const closeAllModals = () => {
    modals.forEach((modal) => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    });

    document.body.classList.remove('modal-open');
  };

  const openModal = (modalId) => {
    const modal = document.getElementById(modalId);

    if (!modal) {
      return;
    }

    closeAllModals();

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    const firstInput = modal.querySelector('input, textarea, button');
    if (firstInput) {
      setTimeout(() => {
        firstInput.focus();
      }, 50);
    }
  };

  openButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const modalId = button.getAttribute('data-modal-open');

      if (!modalId) {
        return;
      }

      openModal(modalId);
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      closeAllModals();
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeAllModals();
    }
  });

  modals.forEach((modal) => {
    const form = modal.querySelector('.modal-form');

    if (!form) {
      return;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const submitButton = form.querySelector('button[type="submit"]');
      const existingMessage = form.querySelector('.form-message');

      if (existingMessage) {
        existingMessage.remove();
      }

      const message = document.createElement('div');
      message.className = 'form-message';
      message.textContent = 'Форма отправлена. Это демонстрационный режим.';
      message.style.marginTop = '8px';
      message.style.fontSize = '14px';
      message.style.color = '#40db75';

      if (submitButton) {
        submitButton.insertAdjacentElement('afterend', message);
      } else {
        form.appendChild(message);
      }

      form.reset();

      setTimeout(() => {
        message.remove();
        closeAllModals();
      }, 1600);
    });
  });
}

console.log('Load');
