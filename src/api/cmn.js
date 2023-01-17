import request from '@/utils/request'
const API = "/admin/cmn"
export default {
    dictList(id) {//数据字典列表
      return request ({
        url: `${API}/childDictList/${id}`,
        method: 'get'
      })
    }
}