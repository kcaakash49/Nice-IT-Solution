import { useLayoutEffect, type RefObject } from "react";

const marker = "[data-reveal]";

function forEachReveal(node: Node, visit: (target: HTMLElement) => void) {
  if (!(node instanceof HTMLElement)) return;
  if (node.matches(marker)) visit(node);
  node.querySelectorAll<HTMLElement>(marker).forEach(visit);
}

export function useViewportReveals(rootRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window) || !("MutationObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pending = new Set<HTMLElement>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!(target instanceof HTMLElement) || !isIntersecting || !pending.delete(target)) return;

        observer.unobserve(target);
        target.dataset.revealState = "visible";
      });
    }, { rootMargin: "0px 0px -16px 0px", threshold: 0 });

    function observe(target: HTMLElement) {
      if (preference.matches || target.dataset.revealState) return;
      target.dataset.revealState = "pending";
      pending.add(target);
      observer.observe(target);
    }

    function unobserve(target: HTMLElement) {
      if (!pending.delete(target)) return;
      observer.unobserve(target);
      delete target.dataset.revealState;
    }

    const changes = new MutationObserver((records) => {
      records.forEach(({ addedNodes, removedNodes }) => {
        removedNodes.forEach((node) => forEachReveal(node, (target) => {
          if (!root.contains(target)) unobserve(target);
        }));
        addedNodes.forEach((node) => forEachReveal(node, (target) => {
          if (root.contains(target)) observe(target);
        }));
      });
    });

    const updatePreference = () => {
      if (preference.matches) {
        pending.forEach(unobserve);
        root.querySelectorAll<HTMLElement>('[data-reveal-state="visible"]').forEach((target) => {
          target.dataset.revealState = "settled";
        });
        return;
      }
      forEachReveal(root, observe);
    };

    function showFocusedContent(event: FocusEvent) {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(marker) : null;
      if (!target) return;
      unobserve(target);
      target.dataset.revealState = "settled";
    }

    changes.observe(root, { childList: true, subtree: true });
    root.addEventListener("focusin", showFocusedContent);
    preference.addEventListener("change", updatePreference);
    updatePreference();

    return () => {
      changes.disconnect();
      root.removeEventListener("focusin", showFocusedContent);
      preference.removeEventListener("change", updatePreference);
      observer.disconnect();
      pending.forEach((target) => { delete target.dataset.revealState; });
      pending.clear();
    };
  }, [rootRef]);
}
