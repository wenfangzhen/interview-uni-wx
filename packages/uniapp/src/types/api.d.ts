// API响应类型声明
declare module '*/api/*' {
  const api: any
  export = api
}

// 通用API响应类型
declare global {
  interface ApiResponse<T = any> {
    code: number
    message: string
    data: T
  }
  
  interface PaginationResponse<T = any> {
    list: T[]
    pagination: {
      page: number
      pageSize: number
      total: number
    }
  }
}

export {}