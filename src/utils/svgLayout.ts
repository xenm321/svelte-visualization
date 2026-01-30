const gridContainer = 1400;
const padding = 30;

export const getSvgWidth = (windowWidth: number): number => {
  switch (true) {
    case windowWidth >= gridContainer:
      return (10 / 12) * (gridContainer - 2 * padding);
    case windowWidth < gridContainer && windowWidth >= 768:
      return (10 / 12) * (windowWidth - 2 * padding);
    default:
      return windowWidth - 2 * padding;
  }
};

export const getNumColumns = (windowWidth: number): number => {
  switch (true) {
    case windowWidth > 900:
      return 3;
    case windowWidth <= 900 && windowWidth > 600:
      return 2;
    default:
      return 1;
  }
};
