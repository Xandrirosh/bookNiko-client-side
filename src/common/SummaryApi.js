export const baseURL = 'http://localhost:5000'

const SummaryApi = {
    register: {
        url: '/api/user/register',
        method: 'post'
    },
    login: {
        url: '/api/user/login',
        method: 'post'
    },
    logout: {
        url: '/api/user/logout',
        method: 'get'
    },
    getUser: {
        url: '/api/user/me',
        method: 'get'
    },
    updateUser: {
        url: '/api/user/update-user',
        method: 'put'
    },
    uploadAvatar: {
        url: 'api/user/upload-avatar',
        method: 'put'
    },
    uploadImage: {
        url: 'api/file/upload-image',
        method: 'post'
    },
    getCategories: {
        url: 'api/category/get-category',
        method: 'get'
    },
    addCategory: {
        url: 'api/category/add-category',
        method: 'post'
    },
    updateCategory: {
        url: 'api/category/update-category',
        method: 'put'
    },
    deleteCategory: {
        url: 'api/category/delete-category',
        method: 'delete'
    },
    createService: {
        url: 'api/service/create',
        method: 'post'
    },
    getServiceByCategory: (id) => [
        `api/service/get-service-by-category?category=${id}`,
        { method: 'GET' }
    ],
    getServicesByCategory: {
        url: 'api/service/get-services-by-category',
        method: 'post'
    },
    getServiceDetails: (serviceId) => ({
        url: `api/service/get-service-details/${serviceId}`,
        method: 'get'
    }),
    updateServiceDetails: {
        url: 'api/service/update-service-details',
        method: 'put'
    },
    deleteServiceDetails: {
        url: 'api/service/delete-service',
        method: 'delete'
    },

}

export default SummaryApi