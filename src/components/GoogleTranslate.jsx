import React, { useEffect } from 'react';

// Languages offered in the dropdown (Google language codes).
// Indian languages first, then common foreign ones.
const LANGUAGES = [
  'hi', // Hindi
  'mr', // Marathi
  'gu', // Gujarati
  'bn', // Bengali
  'ta', // Tamil
  'te', // Telugu
  'kn', // Kannada
  'ml', // Malayalam
  'pa', // Punjabi
  'or', // Odia
  'ur', // Urdu
  'as', // Assamese
  'ar', // Arabic
  'fr', // French
  'de', // German
  'es', // Spanish
  'ru', // Russian
  'zh-CN', // Chinese
  'ja', // Japanese
].join(',');

const CONTAINER_ID = 'google_translate_element';
const SCRIPT_ID = 'google-translate-script';

// Google Translate rewrites text nodes in the page. When React later tries to
// update or remove one of those nodes it can throw "removeChild/insertBefore:
// node is not a child". This well-known patch makes those calls safe.
if (typeof Node === 'function' && Node.prototype && !Node.prototype.__gtPatched) {
  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function (child) {
    if (child.parentNode !== this) return child;
    return originalRemoveChild.call(this, child);
  };
  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function (newNode, referenceNode) {
    if (referenceNode && referenceNode.parentNode !== this) return newNode;
    return originalInsertBefore.call(this, newNode, referenceNode);
  };
  Node.prototype.__gtPatched = true;
}

const initWidget = () => {
  const container = document.getElementById(CONTAINER_ID);
  if (!container || container.childElementCount > 0) return; // already set up
  if (!window.google?.translate?.TranslateElement) return;
  new window.google.translate.TranslateElement(
    {
      pageLanguage: 'en',
      includedLanguages: LANGUAGES,
      layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
      autoDisplay: false,
    },
    CONTAINER_ID
  );
};

// Language picker powered by Google Translate. Lets visitors who don't read
// English view the whole site in their own language.
const GoogleTranslate = ({ className = '' }) => {
  useEffect(() => {
    window.googleTranslateElementInit = initWidget;

    if (document.getElementById(SCRIPT_ID)) {
      // Script already loaded (e.g. component re-mounted) — just build the widget.
      initWidget();
      return;
    }

    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className={`gt-wrapper ${className}`} title="Translate this website">
      <svg xmlns="http://www.w3.org/2000/svg" className="gt-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      <div id={CONTAINER_ID} />
    </div>
  );
};

export default GoogleTranslate;
