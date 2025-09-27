const GetRandomValue = (min: number, max: number) => {
  return Math.floor(min + Math.random() * (max - min + 1));
};

const GetRandomMemberFromArray = <T>(datas: Array<T>) => {
  return datas[Math.floor(Math.random() * datas.length)];
};

const GetMultipleRandomMemberFromArray = <T>(datas: Array<T>, total: number) => {
  return datas.sort(() => 0.5 - Math.random()).slice(0, total);
};

export { GetRandomValue, GetRandomMemberFromArray, GetMultipleRandomMemberFromArray };
