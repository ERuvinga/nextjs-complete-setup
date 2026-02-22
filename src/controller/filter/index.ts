// function that parse filter

interface filterDatas {
  search?: string;
  limit?: number;
  page?: number;
  categoryId?: string;
  status?: string;
  keyword?: string;
  shopId?: string;
  ownerId?: string;
  chatId?: string;
}

const CheckifQuestionMarkExistInQuery = (query: string) => {
  return query?.startsWith('?');
};

const parseQueryFilters = (filters: filterDatas) => {
  let query: string = '';

  //adding filter to query if exist
  if (filters?.search) {
    query = `?search=${filters?.search}`; // Adding ? for First filter if existing
  }
  if (filters?.limit) {
    query = CheckifQuestionMarkExistInQuery(query)
      ? `${query}&limit=${filters?.limit}`
      : `?limit=${filters?.limit}`;
  }
  if (filters?.keyword) {
    query = CheckifQuestionMarkExistInQuery(query)
      ? `${query}&search=${filters?.keyword}`
      : `?search=${filters?.keyword}`;
  }
  if (filters?.page) {
    query = CheckifQuestionMarkExistInQuery(query)
      ? `${query}&page=${filters?.page}`
      : `?page=${filters?.page}`;
  }
  if (filters?.shopId) {
    query = CheckifQuestionMarkExistInQuery(query)
      ? `${query}&shopId=${filters?.shopId}`
      : `?shopId=${filters?.shopId}`;
  }
  if (filters?.ownerId) {
    query = CheckifQuestionMarkExistInQuery(query)
      ? `${query}&ownerId=${filters?.ownerId}`
      : `?ownerId=${filters?.ownerId}`;
  }
  if (filters?.chatId) {
    query = CheckifQuestionMarkExistInQuery(query)
      ? `${query}&chatId=${filters?.chatId}`
      : `?chatId=${filters?.chatId}`;
  }
  if (filters?.status) {
    query = CheckifQuestionMarkExistInQuery(query)
      ? `${query}&status=${filters?.status}`
      : `?status=${filters?.status}`;
  }

  if (filters?.categoryId) {
    query = CheckifQuestionMarkExistInQuery(query)
      ? `${query}&categoryId=${filters?.categoryId}`
      : `?categoryId=${filters?.categoryId}`;
  }

  //console.log(query);
  return query;
};

export default parseQueryFilters;
