import React from "react";
import styles from "./Paginator.module.scss";

const Paginator = ({ currentPage, totalPages, onPageChange, onRowsPerPageChange }) => {

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className={styles.paginator}>
      <button 
        onClick={handlePreviousPage} 
        disabled={currentPage === 1} 
        className={styles.paginatorButton}
      >
        Anterior
      </button>
      
      <span className={styles.pageInfo}>
        Página {currentPage } de {Math.ceil(totalPages / 30)}
      </span>
      
      <button 
        onClick={handleNextPage} 
        disabled={currentPage === totalPages} 
        className={styles.paginatorButton}
      >
        Próximo
      </button>
    </div>
  );
};

export default Paginator;
