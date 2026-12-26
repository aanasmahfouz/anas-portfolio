"use client";

import { useEffect, useRef, type ReactNode } from "react";

const AR_CHAR = /[\u0600-\u06FF]/;
const DIACRITICS = "\\u064B-\\u065F";
const SKIP_SELECTOR =
  "script,style,textarea,input,code,pre,svg,canvas,noscript,select,option,a,button,[role='button'],.no-tail";
const TAIL_WORD_RE = new RegExp(
  `([\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF]*[يىنبثفقتلكسشصض][${DIACRITICS}]*)((?![\\u0620-\\u064A\\u066E-\\u06D3\\u06D5\\u06EE\\u06EF\\u06FA-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF${DIACRITICS}]))`,
  "gu"
);

function processNode(root: Node) {
  if (
    root.nodeType === Node.ELEMENT_NODE &&
    ((root as Element).matches(SKIP_SELECTOR) || (root as Element).closest(SKIP_SELECTOR))
  ) {
    return;
  }

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (
        !parent ||
        parent.classList.contains("ar-word-wrap") ||
        parent.closest(".ar-word-wrap") ||
        parent.closest(SKIP_SELECTOR) ||
        !(parent.closest("h1,h2,h3,h4,h5,h6,.ar-heading") || parent.classList.contains("ar-heading"))
      ) {
        return NodeFilter.FILTER_REJECT;
      }
      return AR_CHAR.test(node.textContent ?? "")
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    },
  });

  const textNodes: Text[] = [];
  let current: Node | null;
  while ((current = walker.nextNode())) {
    textNodes.push(current as Text);
  }

  for (const node of textNodes) {
    const text = node.textContent ?? "";
    TAIL_WORD_RE.lastIndex = 0;
    if (!TAIL_WORD_RE.test(text)) continue;
    TAIL_WORD_RE.lastIndex = 0;

    const frag = document.createDocumentFragment();
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let matched = false;

    while ((match = TAIL_WORD_RE.exec(text)) !== null) {
      matched = true;
      if (match.index > lastIndex) {
        frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const span = document.createElement("span");
      span.className = "ar-word-wrap";
      span.textContent = match[1];
      frag.appendChild(span);
      lastIndex = TAIL_WORD_RE.lastIndex;
    }

    if (matched) {
      if (lastIndex < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIndex)));
      }
      node.parentNode?.replaceChild(frag, node);
    }
  }
}

export default function ArTailWrap({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    processNode(el);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const added of mutation.addedNodes) {
          if (added.nodeType === Node.ELEMENT_NODE || added.nodeType === Node.TEXT_NODE) {
            const target = added.nodeType === Node.TEXT_NODE ? added.parentNode : added;
            if (target) processNode(target);
          }
        }
      }
    });

    observer.observe(el, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{children}</div>;
}
