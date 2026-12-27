export const responseSender = <T>(
  message: string,
  status: number,
  success: boolean,
  data: T,
) => {
  return { message, status, data, success };
};

export const generatePagination = <T>(
  data: { rows: T[]; count: number },
  page: number,
  limit: number,
) => {
  return {
    data: data.rows,
    pageInfo: {
      total: data.count,
      page: Number(page),
      totalPage: Math.ceil(data.count / limit),
      limit,
    },
  };
};
