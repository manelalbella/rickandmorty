import "./footer-grid.css";

const FooterGrid = ({ page, setPage, totalPages }) => {

  const onPrev = () => {
    setPage(page - 1)
  }

  const onNext = () => {
    setPage(page + 1)
  }

  return (
    <div className="footer-grid">
      <button
        onClick={onPrev}
        disabled={page === 1}
      >
        Previus 
      </button>
      <button
        onClick={onNext}
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default FooterGrid;
