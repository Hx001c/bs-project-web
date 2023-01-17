import request from '@/utils/request'
const API = "/admin/hosp/hospitalSet"
export default {
  getHospsetPage(pageNum, size, searchObject) {
    return request({
      url: `${API}/page/${pageNum}/${size}`,
      method: 'post',
      contentType: "application/json; charset=utf-8",
      data: searchObject
    })
  },
  deleteHospsetById(hospId) {
    return request({
      url: `${API}/deleteById/${hospId}`,
      method: 'delete'
    })
  },
  saveHospset(hospset) {
    return request({
      url: `${API}/saveHospSet`,
      method: 'post',
      data: hospset
    })
  },
  getHospsetaById(hospId) {
    return request({
      url: `${API}/getHospSetById/${hospId}`,
      method: 'get'
    })
  },
  updateHospset(hospset) {
    return request({
      url: `${API}/updateHospSet`,
      method: 'put',
      contentType: "application/json; charset=utf-8",
      data: hospset
    })
  },
  batchDeleteHospset(ids) {
    return request({
      url: `${API}/batchDeleteHospSet`,
      method: 'delete',
      data: ids
    })
  },
  updateHospSetStatus(hospId,hospStatus) {
    return request({
      url: `${API}/updateHospSetStatus/${hospId}/${hospStatus}`,
      method: 'post'
    })
  }

}