import { useEffect } from 'react';

/**
 * Hook qui observe les changements de taille d'un élément DOM via ResizeObserver.
 * Le callback est appelé à chaque changement de taille.
 * L'observation n'est active que si `enabled` est true.
 * Le cleanup (disconnect) est géré automatiquement par React.
 *
 * @param {React.RefObject} targetRef - ref vers l'élément à observer
 * @param {function} callback - fonction appelée à chaque changement de taille
 * @param {boolean} enabled - active ou désactive l'observation
 */
function useResizeObserver(targetRef, callback, enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const el = targetRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver(entries => {
      callback(entries[0]);
    });

    ro.observe(el);

    return () => ro.disconnect();
  }, [targetRef, callback, enabled]);
}

export default useResizeObserver;

