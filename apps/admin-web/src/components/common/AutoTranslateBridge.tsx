import React, { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { translateText } from '../../i18n/translateEngine';

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'SVG']);

function shouldSkipElement(el: Element | null): boolean {
  let cur: Element | null = el;
  while (cur) {
    if (SKIP_TAGS.has(cur.tagName)) return true;
    if (cur.getAttribute('data-no-translate') === 'true') return true;
    cur = cur.parentElement;
  }
  return false;
}

export const AutoTranslateBridge: React.FC = () => {
  const { language } = useApp();
  const originalTextMap = useRef(new WeakMap<Text, string>());
  const lastWrittenTextMap = useRef(new WeakMap<Text, string>());

  const originalAttrMap = useRef(new WeakMap<Element, Record<string, string>>());
  const lastWrittenAttrMap = useRef(new WeakMap<Element, Record<string, string>>());

  useEffect(() => {
    document.documentElement.lang = language;
    const root = document.getElementById('root') || document.body;
    if (!root) return;

    let isApplying = false;

    const processTextNode = (node: Text) => {
      if (!node.parentElement || shouldSkipElement(node.parentElement)) return;
      // Avoid touching textarea user content
      if (node.parentElement.tagName === 'TEXTAREA') return;

      const current = node.nodeValue || '';
      if (!current.trim()) return;

      const lastWritten = lastWrittenTextMap.current.get(node);
      if (lastWritten !== current) {
        // Either brand new text node or React updated its content
        originalTextMap.current.set(node, current);
      }

      const sourceText = originalTextMap.current.get(node) ?? current;
      const targetText = translateText(sourceText, language);

      if (current !== targetText) {
        lastWrittenTextMap.current.set(node, targetText);
        node.nodeValue = targetText;
      } else {
        lastWrittenTextMap.current.set(node, current);
      }
    };

    const processElementAttrs = (el: Element) => {
      if (shouldSkipElement(el)) return;
      const attrs = ['placeholder', 'title', 'aria-label'] as const;

      for (const attr of attrs) {
        const val = el.getAttribute(attr);
        if (!val || !val.trim()) continue;

        const origRec = originalAttrMap.current.get(el) || {};
        const lastRec = lastWrittenAttrMap.current.get(el) || {};

        if (lastRec[attr] !== val) {
          origRec[attr] = val;
          originalAttrMap.current.set(el, origRec);
        }

        const sourceVal = origRec[attr] ?? val;
        const targetVal = translateText(sourceVal, language);

        if (val !== targetVal) {
          lastRec[attr] = targetVal;
          lastWrittenAttrMap.current.set(el, lastRec);
          el.setAttribute(attr, targetVal);
        } else {
          lastRec[attr] = val;
          lastWrittenAttrMap.current.set(el, lastRec);
        }
      }
    };

    const walkAndTranslate = (container: Node) => {
      if (container.nodeType === Node.TEXT_NODE) {
        processTextNode(container as Text);
        return;
      }

      if (container.nodeType === Node.ELEMENT_NODE) {
        processElementAttrs(container as Element);
      }

      const walker = document.createTreeWalker(
        container,
        NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT
      );

      let node: Node | null = walker.nextNode();
      while (node) {
        if (node.nodeType === Node.TEXT_NODE) {
          processTextNode(node as Text);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          processElementAttrs(node as Element);
        }
        node = walker.nextNode();
      }
    };

    const applyAll = () => {
      if (isApplying) return;
      isApplying = true;
      try {
        walkAndTranslate(root);
      } finally {
        isApplying = false;
      }
    };

    applyAll();

    const observer = new MutationObserver((mutations) => {
      if (isApplying) return;
      isApplying = true;
      try {
        for (const m of mutations) {
          if (m.type === 'characterData' && m.target.nodeType === Node.TEXT_NODE) {
            processTextNode(m.target as Text);
          } else if (m.type === 'attributes' && m.target.nodeType === Node.ELEMENT_NODE) {
            processElementAttrs(m.target as Element);
          } else if (m.type === 'childList') {
            m.addedNodes.forEach((added) => walkAndTranslate(added));
          }
        }
      } finally {
        isApplying = false;
      }
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'title', 'aria-label'],
    });

    return () => {
      observer.disconnect();
    };
  }, [language]);

  return null;
};
