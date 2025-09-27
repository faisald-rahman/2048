import { css } from '@emotion/css';

const getGridCss = (gridRow: number, gridColumn: number) => {
  return css`
    display: inline-grid;
    grid-template-columns: repeat(${gridRow}, minmax(102px, 1fr));
    grid-template-rows: repeat(${gridColumn}, minmax(102px, 1fr));
    gap: 24px 12px;
    background-color: #424242;
    padding: 16px;
    border-radius: 24px;

    before {
      content: '';
      width: 0;
      padding-bottom: 100%;
      grid-row: 1 / 1;
      grid-column: 1 / 1;
    }

    *:first-child {
      grid-row: 1 / 1;
      grid-column: 1 / 1;
    }

    * {
      background: #828282;
      border-radius: 16px;
    }

    @media (min-height: 1200px) {
      grid-template-columns: repeat(${gridRow}, minmax(120px, 1fr)) !important;
      grid-template-rows: repeat(${gridColumn}, minmax(120px, 1fr)) !important;
      gap: 26px 14px;
      padding: 18px;
    }

    @media (max-height: 846px), (max-width: 431px) {
      grid-template-columns: repeat(${gridRow}, minmax(70px, 1fr)) !important;
      grid-template-rows: repeat(${gridColumn}, minmax(70px, 1fr)) !important;
      padding: 12px !important;
      gap: 14px 10px !important;
    }

    @media (max-height: 710px), (max-width: 385px) {
      grid-template-columns: repeat(${gridRow}, minmax(58px, 1fr)) !important;
      grid-template-rows: repeat(${gridColumn}, minmax(58px, 1fr)) !important;
      padding: 8px !important;
      gap: 12px 6px !important;
    }
  `;
};

export { getGridCss };
