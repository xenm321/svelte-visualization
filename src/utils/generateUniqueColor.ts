import type { RgbString } from '../models/RgbString';

const generateColor = (): RgbString => {
  const colorArray = [];
  for (let i = 0; i < 3; i++) {
    const randomNumber = Math.floor(Math.random() * 255);
    colorArray.push(randomNumber);
  }

  return `rgb(${colorArray[0]},${colorArray[1]},${colorArray[2]})`;
};

export const generateUniqueColor = (isUsed: (c: RgbString) => boolean): RgbString => {
  let color: RgbString;

  do {
    color = generateColor();
  } while (isUsed(color));

  return color;
};
