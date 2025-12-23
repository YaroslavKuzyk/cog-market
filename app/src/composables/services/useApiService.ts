import ApiService from "@/services/ApiService";

export const useApiService = () => {
  const provider = new ApiService();

  return {
    get: provider.get.bind(provider),
    post: provider.post.bind(provider),
    put: provider.put.bind(provider),
    patch: provider.patch.bind(provider),
    delete: provider.delete.bind(provider),
    getToken: ApiService.getToken,
    setToken: ApiService.setToken,
    removeToken: ApiService.removeToken,
  };
};
