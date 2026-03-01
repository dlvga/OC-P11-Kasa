import { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import arrowUp from '../../assets/icons/arrow-up-desktop.svg';
import styles from './Collapse.module.scss';

const Collapse = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [height, setHeight] = useState(0);
  const [auto, setAuto] = useState(false); // true = max-height: none (après animation d'ouverture)
  const contentRef = useRef(null);

  const toggle = () => {
    const node = contentRef.current;
    if (!node) return;

    if (!isOpen) {
      // Ouverture : mesurer et animer vers la hauteur réelle
      setAuto(false);
      setHeight(node.scrollHeight);
      setIsOpen(true);
    } else {
      // Fermeture : repasser en px pour que la transition CSS puisse animer vers 0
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
          className={`${styles.arrow} ${isOpen ? styles['arrow-open'] : ''}`}
        />
      </button>

      <div
        className={styles.content}
        style={{ maxHeight: auto ? 'none' : `${height}px` }}
        onTransitionEnd={() => {
          // Après l'animation d'ouverture, laisser le navigateur gérer la hauteur librement
          // (utile en responsive : le contenu peut se recalculer si la fenêtre est redimensionnée)
          if (isOpen) setAuto(true);
        }}
        aria-hidden={!isOpen}
      >
        <div ref={contentRef} className={styles['content-inner']}>
          {children}
        </div>
      </div>
    </div>
  );
};

Collapse.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default Collapse;
