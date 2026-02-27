import { useState, useRef, useCallback } from 'react';
/*import PropTypes from 'prop-types';*/
import arrowUp from '../../assets/icons/arrow-up-desktop.svg';
import useResizeObserver from '../../utils/useResizeObserver.js';
import styles from './Collapse.module.scss';

const Collapse = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [height, setHeight] = useState(0);
  const [auto, setAuto] = useState(false); // true = max-height: none (après animation d'ouverture)
  const contentRef = useRef(null);

  // Recalcule la hauteur si le contenu change pendant que le collapse est ouvert
  // (ex: image qui charge, contenu asynchrone, redimensionnement fenêtre)
  // Désactivé quand auto=true (on laisse le contenu se gérer librement)
  const handleResize = useCallback(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, []);

  useResizeObserver(contentRef, handleResize, isOpen && !auto);

  const toggle = () => {
    const node = contentRef.current;
    if (!node) return;

    if (!isOpen) {
      // Ouverture : mesurer et animer vers la hauteur réelle
      setAuto(false);
      setHeight(node.scrollHeight);
      setIsOpen(true);
    } else {
      // Fermeture : fixer la hauteur actuelle comme point de départ, puis animer vers 0
      setAuto(false);
      setHeight(node.scrollHeight);
      requestAnimationFrame(() => setHeight(0));
      setIsOpen(false);
    }
  };

  return (
    <div className={styles.collapse}>
      <button
        type="button"
        className={styles.header}
        onClick={toggle}
        aria-expanded={isOpen}
      >
        <span className={styles.title}>{title}</span>
        <img
          src={arrowUp}
          alt=""
          className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`}
        />
      </button>

      <div
        className={styles.content}
        style={{ maxHeight: auto ? 'none' : `${height}px` }}
        onTransitionEnd={() => {
          // Après l'animation d'ouverture, passer en "auto" pour laisser le contenu évoluer librement
          if (isOpen) setAuto(true);
        }}
        aria-hidden={!isOpen}
      >
        <div ref={contentRef} className={styles.inner}>
          {children}
        </div>
      </div>
    </div>
  );
};

/*Collapse.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};*/

export default Collapse;
