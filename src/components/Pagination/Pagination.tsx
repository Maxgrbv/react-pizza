import React from "react";
import styles from "./Pagination.module.scss";
import ReactPaginate from "react-paginate";

type PaginationProps = {
  currentPage: number;
  onChangePage: (page: number) => void;
};

export function Pagination({ currentPage, onChangePage }: PaginationProps) {
  return (
    <ReactPaginate
      className={styles.root}
      breakLabel="..."
      previousLabel="<--"
      nextLabel="-->"
      onPageChange={(event) => onChangePage(event.selected + 1)}
      pageRangeDisplayed={4}
      pageCount={3}
      forcePage={currentPage - 1}
      renderOnZeroPageCount={null}
    />
  );
}
