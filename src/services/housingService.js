import housingData from '../data/logements.json';

export const getAll = () => {
  return housingData;
};

export const getById = (id) => {
  return housingData.find((housing) => housing.id === id) || null;
};
