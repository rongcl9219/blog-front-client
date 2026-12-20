import Abstract from '@/core/request/http'

/**
 * @description 分类接口
 */
class ClassApi extends Abstract {
  /**
     * 获取全部分类
     */
  getAllClass() {
    return this.fetchGet({
      url: '/getAllClass'
    })
  }

  /**
     * 获取分类
     */
  getClass() {
    return this.fetchGet({
      url: '/getClass'
    })
  }
}

let instance
export default (function() {
  if (instance) {
    return instance
  }
  instance = new ClassApi()
  return instance
})()
